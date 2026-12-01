"use client";

import { useState } from "react";
import {
  Receipt,
  Menu,
  Search,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../../../Components/Sidebar";

export default function PayBillPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [billFetched, setBillFetched] = useState(false);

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
              Pay Bill
            </h1>

            <p className="text-gray-400 mt-1">
              Fetch and pay BBPS bills instantly
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Form */}
          <div className="lg:col-span-2 glass border border-white/10 rounded-3xl p-6 lg:p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white">
              Bill Details
            </h2>

            <p className="text-gray-400 mt-2">
              Biller select karke consumer number enter karein.
            </p>

            <div className="space-y-6 mt-8">
              <div>
                <label className="text-gray-300 font-medium">
                  Select Biller
                </label>

                <select className="mt-2 w-full bg-black/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500">
                  <option className="text-black">Electricity</option>
                  <option className="text-black">DTH</option>
                  <option className="text-black">Broadband</option>
                  <option className="text-black">Gas</option>
                  <option className="text-black">Water</option>
                </select>
              </div>

              <div>
                <label className="text-gray-300 font-medium">
                  Consumer Number
                </label>

                <input
                  type="text"
                  placeholder="Enter consumer number"
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

              <button
                onClick={() => setBillFetched(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Fetch Bill
              </button>

              {billFetched && (
                <div className="bg-blue-600/20 border border-blue-500/30 rounded-3xl p-6">
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">
                      <Receipt size={28} />
                    </div>

                    <div>
                      <p className="text-blue-100">
                        Amount Due
                      </p>

                      <h2 className="text-4xl font-black">
                        ₹850
                      </h2>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-6 text-sm">
                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-gray-300">Customer</p>
                      <h4 className="text-white font-bold mt-1">
                        Demo Customer
                      </h4>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-gray-300">Due Date</p>
                      <h4 className="text-white font-bold mt-1">
                        25 Jun 2026
                      </h4>
                    </div>
                  </div>

                  <button className="mt-6 w-full bg-green-600 hover:bg-green-700 transition py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2">
                    <CreditCard size={20} />
                    Pay Now
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Info */}
          <div className="space-y-6">
            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl">
              <h3 className="text-2xl font-bold">
                BBPS Flow
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Select biller</p>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Fetch bill amount</p>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="text-green-300" />
                  <p>Pay from wallet</p>
                </div>
              </div>
            </div>

            <div className="glass border border-white/10 rounded-3xl p-6 text-white">
              <ShieldCheck className="text-green-400 mb-4" />

              <h3 className="text-2xl font-bold">
                Secure Payment
              </h3>

              <p className="mt-3 text-gray-400">
                Payment wallet balance se hoga aur transaction history me save
                hoga.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}