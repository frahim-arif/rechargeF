"use client";


import { useState } from "react";
import {
  Smartphone,
  Menu,
  Search,
  Wifi,
  PhoneCall,
  CalendarDays,
  Zap,
} from "lucide-react";

import Sidebar from "../../../Components/Sidebar";

export default function RechargePlansPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPlans, setShowPlans] = useState(false);

  const plans = [
    {
      price: 199,
      data: "1.5GB / Day",
      validity: "28 Days",
      calls: "Unlimited Calls",
      tag: "Popular",
    },
    {
      price: 299,
      data: "2GB / Day",
      validity: "28 Days",
      calls: "Unlimited Calls",
      tag: "Best Value",
    },
    {
      price: 399,
      data: "2.5GB / Day",
      validity: "56 Days",
      calls: "Unlimited Calls",
      tag: "Recommended",
    },
  ];

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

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

      <section className="flex-1 overflow-hidden p-4 lg:p-8">
        <div className="glass border border-white/10 rounded-3xl p-5 flex items-center gap-4 shadow-xl">
          <button
            className="lg:hidden text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={30} />
          </button>

          <div>
            <h1 className="text-2xl lg:text-4xl font-bold text-white">
              Mobile Recharge Plans
            </h1>

            <p className="text-gray-400 mt-1">
              Find plans and recharge instantly
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 glass border border-white/10 rounded-3xl p-6 lg:p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white">
              Search Plans
            </h2>

            <p className="text-gray-400 mt-2">
              Mobile number aur operator select karein.
            </p>

            <div className="grid md:grid-cols-2 gap-5 mt-8">
              <input
                type="text"
                maxLength={10}
                placeholder="Mobile Number"
                className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
              />

              <select className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500">
                <option className="text-black">Jio</option>
                <option className="text-black">Airtel</option>
                <option className="text-black">Vi</option>
                <option className="text-black">BSNL</option>
              </select>

              <select className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500">
                <option className="text-black">Assam</option>
                <option className="text-black">Delhi NCR</option>
                <option className="text-black">Mumbai</option>
                <option className="text-black">West Bengal</option>
              </select>

              <button
                onClick={() => setShowPlans(true)}
                className="bg-blue-600 hover:bg-blue-700 transition rounded-2xl text-white font-bold flex items-center justify-center gap-2 py-4"
              >
                <Search size={20} />
                Get Plans
              </button>
            </div>
          </div>

          <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl">
            <Zap size={34} />

            <h3 className="text-2xl font-bold mt-4">
              Fast Recharge
            </h3>

            <p className="text-blue-100 mt-3">
              Plans select karke wallet balance se instant recharge karein.
            </p>
          </div>
        </div>

        {showPlans && (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
            {plans.map((plan) => (
              <div
                key={plan.price}
                className="glass border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center">
                      <Smartphone />
                    </div>

                    <h3 className="text-3xl font-black">
                      ₹{plan.price}
                    </h3>
                  </div>

                  <span className="bg-blue-600/30 text-blue-300 px-3 py-1 rounded-full text-sm">
                    {plan.tag}
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Wifi size={20} />
                    {plan.data}
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <PhoneCall size={20} />
                    {plan.calls}
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <CalendarDays size={20} />
                    {plan.validity}
                  </div>
                </div>

                <button className="mt-6 w-full bg-green-600 hover:bg-green-700 transition py-4 rounded-2xl text-white font-bold">
                  Recharge Now
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}