"use client";

import { useEffect, useState } from "react";

import Sidebar from "../../Components/Sidebar";

import api from "@/lib/api";

import {
  Smartphone,
  Wallet,
  CheckCircle2,
  Clock3,
  Zap,
  Menu,
  X,
} from "lucide-react";

export default function RechargePage() {

  const [mobile, setMobile] = useState("");

  const [operator, setOperator] =
    useState("Jio");

  const [amount, setAmount] =
    useState("");

  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [wallet, setWallet] =
    useState(0);

  const [successPopup, setSuccessPopup] =
    useState(false);

  /* Load User + History */
  useEffect(() => {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (user) {

      setWallet(user.wallet || 0);

      fetchHistory(user._id || user.id);

    }

  }, []);

  /* Fetch History */
  const fetchHistory = async (userId) => {

    try {

      const response = await api.get(
        `/recharge/history/${userId}`
      );

      setHistory(
        response.data.history || []
      );

    } catch (error) {

      console.log(error);

    }

  };

  /* Recharge */
  const handleRecharge = async (e) => {

    e.preventDefault();

    if (
      !mobile ||
      !amount ||
      mobile.length !== 10
    ) {

      alert(
        "Please enter valid details"
      );

      return;

    }

    try {

      setLoading(true);

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const payload = {

        userId:
          user._id || user.id,

        mobile,

        operator,

        amount: Number(amount),

      };

      const response =
        await api.post(
          "/recharge/create",
          payload
        );

      /* Update Wallet */
      const updatedUser = {

        ...user,

        wallet:
          response.data.walletBalance,

      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setWallet(
        response.data.walletBalance
      );

      /* Refresh History */
      fetchHistory(
        user._id || user.id
      );

      /* Reset */
      setMobile("");

      setAmount("");

      setOperator("Jio");

      /* Success Popup */
      setSuccessPopup(true);

      setTimeout(() => {

        setSuccessPopup(false);

      }, 3000);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Recharge Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <main className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">

      {/* Overlay */}
      {sidebarOpen && (

        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />

      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static z-50 top-0 left-0 h-screen transition-all duration-300

        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        <Sidebar />

      </div>

      {/* Main */}
      <section className="flex-1 p-5 lg:p-8 overflow-hidden">

        {/* Topbar */}
        <div className="glass rounded-3xl p-5 border border-white/10 flex items-center justify-between">

          <div className="flex items-center gap-4">

            {/* Mobile Menu */}
            <button
              className="lg:hidden text-white"
              onClick={() =>
                setSidebarOpen(true)
              }
            >

              <Menu size={30} />

            </button>

            <div>

              <h1 className="text-3xl lg:text-4xl font-bold text-white">

                Recharge

              </h1>

              <p className="text-gray-400 mt-1">

                Fast mobile recharge ⚡

              </p>

            </div>

          </div>

          {/* Wallet */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-3 rounded-2xl text-white flex items-center gap-3 shadow-lg">

            <Wallet size={22} />

            <div>

              <p className="text-sm">
                Wallet
              </p>

              <h2 className="font-bold text-lg">
                ₹ {wallet}
              </h2>

            </div>

          </div>

        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-8">

          {/* Recharge Form */}
          <div className="xl:col-span-2">

            <div className="glass rounded-[32px] p-8 border border-white/10 shadow-2xl">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">

                  <Smartphone className="text-blue-400" />

                </div>

                <div>

                  <h2 className="text-3xl font-bold text-white">

                    Mobile Recharge

                  </h2>

                  <p className="text-gray-400 mt-1">

                    Recharge Jio, Airtel, Vi & BSNL instantly

                  </p>

                </div>

              </div>

              <form
                onSubmit={handleRecharge}
                className="space-y-6"
              >

                {/* Mobile */}
                <div>

                  <label className="block text-white mb-3 font-medium">

                    Mobile Number

                  </label>

                  <input
                    type="number"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(
                        e.target.value
                      )
                    }
                    placeholder="Enter 10 digit number"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

                {/* Operator */}
                <div>

                  <label className="block text-white mb-3 font-medium">

                    Select Operator

                  </label>

                  <select
                    value={operator}
                    onChange={(e) =>
                      setOperator(
                        e.target.value
                      )
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  >

                    <option className="bg-slate-900">
                      Jio
                    </option>

                    <option className="bg-slate-900">
                      Airtel
                    </option>

                    <option className="bg-slate-900">
                      Vi
                    </option>

                    <option className="bg-slate-900">
                      BSNL
                    </option>

                  </select>

                </div>

                {/* Amount */}
                <div>

                  <label className="block text-white mb-3 font-medium">

                    Recharge Amount

                  </label>

                  <input
                    type="number"
                    value={amount}
                    onChange={(e) =>
                      setAmount(
                        e.target.value
                      )
                    }
                    placeholder="Enter amount"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

                {/* Quick Plans */}
                <div>

                  <p className="text-white mb-4 font-medium">

                    Quick Plans

                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                    {[199, 299, 399, 599].map(
                      (plan) => (

                        <button
                          key={plan}
                          type="button"
                          onClick={() =>
                            setAmount(plan)
                          }
                          className="bg-white/5 hover:bg-blue-600 transition border border-white/10 rounded-2xl py-4 text-white font-semibold"
                        >

                          ₹ {plan}

                        </button>

                      )
                    )}

                  </div>

                </div>

                {/* Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-[1.01] transition py-4 rounded-2xl text-white font-bold text-lg shadow-xl"
                >

                  {loading
                    ? "Processing..."
                    : "Recharge Now"}

                </button>

              </form>

            </div>

          </div>

          {/* Side Cards */}
          <div className="space-y-6">

            {/* Preview */}
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">

              <h2 className="text-2xl font-bold text-white">

                Live Preview

              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between">

                  <span className="text-gray-400">
                    Mobile
                  </span>

                  <span className="text-white font-semibold">
                    {mobile || "--------"}
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <span className="text-gray-400">
                    Operator
                  </span>

                  <span className="text-white font-semibold">
                    {operator}
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <span className="text-gray-400">
                    Amount
                  </span>

                  <span className="text-green-400 font-bold text-xl">
                    ₹ {amount || 0}
                  </span>

                </div>

              </div>

            </div>

            {/* Status */}
            <div className="glass rounded-3xl p-6 border border-white/10 shadow-xl">

              <h2 className="text-2xl font-bold text-white">

                Service Status

              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex items-center gap-3 text-green-400">

                  <CheckCircle2 size={20} />

                  Jio Server Online

                </div>

                <div className="flex items-center gap-3 text-green-400">

                  <CheckCircle2 size={20} />

                  Airtel Server Online

                </div>

                <div className="flex items-center gap-3 text-yellow-400">

                  <Clock3 size={20} />

                  VI Delay 2 mins

                </div>

                <div className="flex items-center gap-3 text-green-400">

                  <Zap size={20} />

                  Fast Recharge Active

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* History */}
        <div className="glass rounded-[32px] p-8 border border-white/10 shadow-2xl mt-10">

          <div className="flex items-center justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold text-white">

                Recent Recharges

              </h2>

              <p className="text-gray-400 mt-1">

                Latest recharge transactions

              </p>

            </div>

          </div>

          {history.length === 0 ? (

            <div className="text-center py-16">

              <p className="text-gray-400 text-lg">

                No recharge history found

              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[700px]">

                <thead>

                  <tr className="border-b border-white/10">

                    <th className="text-left py-5 text-gray-400">

                      Mobile

                    </th>

                    <th className="text-left py-5 text-gray-400">

                      Operator

                    </th>

                    <th className="text-left py-5 text-gray-400">

                      Amount

                    </th>

                    <th className="text-left py-5 text-gray-400">

                      Status

                    </th>

                    <th className="text-left py-5 text-gray-400">

                      Transaction ID

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {history.map(
                    (item, index) => (

                      <tr
                        key={index}
                        className="border-b border-white/5 hover:bg-white/5 transition"
                      >

                        <td className="py-5 text-white font-medium">

                          {item.mobile}

                        </td>

                        <td className="text-gray-300">

                          {item.operator}

                        </td>

                        <td className="text-green-400 font-bold">

                          ₹{item.amount}

                        </td>

                        <td>

                          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">

                            {item.status}

                          </span>

                        </td>

                        <td className="text-cyan-400">

                          {
                            item.transactionId
                          }

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Success Popup */}
        {successPopup && (

          <div className="fixed top-8 right-8 z-50 bg-green-500 text-white px-6 py-5 rounded-2xl shadow-2xl animate-bounce">

            <h2 className="font-bold text-lg">

              Recharge Successful ✅

            </h2>

            <p className="mt-1 text-sm">

              Recharge completed successfully

            </p>

          </div>

        )}

      </section>

    </main>

  );

}