"use client";

import { useState } from "react";

import {
  User,
  Landmark,
  IndianRupee,
  Send,
  ShieldCheck,
  Clock,
  Receipt,
  CheckCircle2,
  Menu,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";

export default function DmtPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

      {/* Main Content */}
      <section className="flex-1 overflow-hidden p-4 lg:p-8">
        {/* Topbar */}
        <div className="glass border border-white/10 rounded-3xl p-5 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-white"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={30} />
            </button>

            <div>
              <h1 className="text-2xl lg:text-4xl font-bold text-white">
                Domestic Money Transfer
              </h1>

              <p className="text-gray-400 mt-1">
                Send money instantly to any bank account
              </p>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 rounded-[35px] p-8 lg:p-10 mt-8 shadow-2xl">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Fast & Secure DMT Service
              </h2>

              <p className="text-blue-100 mt-4 text-lg leading-relaxed">
                Customer ke bank account me paisa instantly transfer karein.
                IMPS based secure transaction aur realtime receipt system ke
                sath.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 border border-white/10 rounded-3xl p-5 text-center text-white">
                <Clock className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">24×7</h3>
                <p className="text-blue-100 text-sm">Service</p>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-3xl p-5 text-center text-white">
                <ShieldCheck className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">Safe</h3>
                <p className="text-blue-100 text-sm">Transfer</p>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-3xl p-5 text-center text-white">
                <Receipt className="mx-auto mb-3" />
                <h3 className="text-2xl font-black">Live</h3>
                <p className="text-blue-100 text-sm">Receipt</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Form */}
          <div className="lg:col-span-2 glass border border-white/10 rounded-3xl p-6 lg:p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white">
              Transfer Money
            </h2>

            <p className="text-gray-400 mt-2">
              Sender aur beneficiary details enter karein.
            </p>

            <div className="space-y-6 mt-8">
              {/* Sender Mobile */}
              <div>
                <label className="text-gray-300 font-medium">
                  Sender Mobile Number
                </label>

                <div className="mt-2 flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 focus-within:border-blue-500 transition">
                  <User className="text-gray-400" size={22} />

                  <input
                    type="text"
                    maxLength={10}
                    placeholder="Enter 10 digit mobile number"
                    className="bg-transparent w-full p-4 text-white outline-none"
                  />
                </div>
              </div>

              {/* Beneficiary Name */}
              <div>
                <label className="text-gray-300 font-medium">
                  Beneficiary Name
                </label>

                <div className="mt-2 flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 focus-within:border-blue-500 transition">
                  <User className="text-gray-400" size={22} />

                  <input
                    type="text"
                    placeholder="Enter beneficiary name"
                    className="bg-transparent w-full p-4 text-white outline-none"
                  />
                </div>
              </div>

              {/* Account Number */}
              <div>
                <label className="text-gray-300 font-medium">
                  Beneficiary Account Number
                </label>

                <div className="mt-2 flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 focus-within:border-blue-500 transition">
                  <Landmark className="text-gray-400" size={22} />

                  <input
                    type="text"
                    placeholder="Enter bank account number"
                    className="bg-transparent w-full p-4 text-white outline-none"
                  />
                </div>
              </div>

              {/* IFSC */}
              <div>
                <label className="text-gray-300 font-medium">
                  IFSC Code
                </label>

                <div className="mt-2 flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 focus-within:border-blue-500 transition">
                  <Landmark className="text-gray-400" size={22} />

                  <input
                    type="text"
                    placeholder="Example: SBIN0001234"
                    className="bg-transparent uppercase w-full p-4 text-white outline-none"
                  />
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="text-gray-300 font-medium">
                  Amount
                </label>

                <div className="mt-2 flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 focus-within:border-blue-500 transition">
                  <IndianRupee className="text-gray-400" size={22} />

                  <input
                    type="number"
                    placeholder="Enter transfer amount"
                    className="bg-transparent w-full p-4 text-white outline-none"
                  />
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg">
                <Send size={20} />
                Transfer Money
              </button>
            </div>
          </div>

          {/* Right Cards */}
          <div className="space-y-6">
            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl">
              <h3 className="text-2xl font-bold">
                DMT Process
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Sender mobile verify karein</p>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Beneficiary details add karein</p>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Amount enter karke transfer karein</p>
                </div>
              </div>
            </div>

            <div className="glass border border-white/10 rounded-3xl p-6 text-white">
              <h3 className="text-2xl font-bold">
                Secure Transfer
              </h3>

              <p className="mt-3 text-gray-400">
                Wallet balance se transaction hoga aur har payment ka receipt
                generate hoga.
              </p>
            </div>

            <div className="glass border border-white/10 rounded-3xl p-6 text-white">
              <h3 className="text-2xl font-bold">
                API Ready
              </h3>

              <p className="mt-3 text-gray-400">
                Ye form baad me Eko DMT API ke sender, beneficiary aur payout
                flow se connect ho jayega.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}