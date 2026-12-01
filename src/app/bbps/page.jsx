"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Zap,
  Tv,
  Wifi,
  Smartphone,
  ArrowRight,
  Menu,
  Receipt,
  ShieldCheck,
  Clock,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";

export default function BbpsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const services = [
    {
      title: "Electricity Bill",
      desc: "Pay electricity bills instantly.",
      icon: <Zap size={34} />,
      href: "/bbps/pay",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "DTH Recharge",
      desc: "Recharge Tata Play and Airtel DTH.",
      icon: <Tv size={34} />,
      href: "/bbps/pay",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Broadband",
      desc: "Pay broadband and internet bills.",
      icon: <Wifi size={34} />,
      href: "/bbps/pay",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Mobile Recharge",
      desc: "Browse recharge plans instantly.",
      icon: <Smartphone size={34} />,
      href: "/bbps/plans",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 z-50 h-screen transition-all duration-300
        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Sidebar />
      </div>

      {/* Main */}
      <section className="flex-1 overflow-hidden p-4 lg:p-8">
        {/* Topbar */}
        <div className="glass border border-white/10 rounded-3xl p-5 flex items-center gap-4 shadow-xl">
          <button
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={30} />
          </button>

          <div>
            <h1 className="text-2xl lg:text-4xl font-bold text-white">
              BBPS Services
            </h1>

            <p className="text-gray-400 mt-1">
              Bharat Bill Payment System
            </p>
          </div>
        </div>

        {/* Hero */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-[35px] p-8 lg:p-10 mt-8 shadow-2xl">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Pay Bills Instantly
              </h2>

              <p className="text-blue-100 mt-5 text-lg leading-relaxed">
                Electricity, DTH, Broadband aur Mobile Recharge ek hi platform
                se manage karein.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-3xl p-5 text-center text-white">
                <Clock className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">24×7</h3>
                <p className="text-blue-100 text-sm">
                  Service
                </p>
              </div>

              <div className="bg-white/10 rounded-3xl p-5 text-center text-white">
                <ShieldCheck className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">
                  Secure
                </h3>
                <p className="text-blue-100 text-sm">
                  Payment
                </p>
              </div>

              <div className="bg-white/10 rounded-3xl p-5 text-center text-white">
                <Receipt className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">
                  Live
                </h3>
                <p className="text-blue-100 text-sm">
                  Receipt
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
          {services.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="glass border border-white/10 rounded-3xl p-7 hover:bg-white/10 transition group"
            >
              <div
                className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${item.color}
                flex items-center justify-center text-white shadow-lg`}
              >
                {item.icon}
              </div>

              <h3 className="text-white text-2xl font-bold mt-7">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">
                {item.desc}
              </p>

              <div className="flex items-center gap-2 text-blue-400 mt-7 font-semibold group-hover:gap-4 transition-all">
                Continue
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}