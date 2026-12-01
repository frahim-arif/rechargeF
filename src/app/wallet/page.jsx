
"use client";

import { useEffect, useState, useCallback } from "react";
import Sidebar from "@/Components/Sidebar";

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function WalletPage() {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getUserId = (currentUser) =>
    currentUser?._id || currentUser?.id || null;

  const getToken = () => localStorage.getItem("token");

  const fetchWalletData = useCallback(async (userId) => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        window.location.href = "/login";
        return;
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [balanceRes, historyRes] = await Promise.all([
        fetch(`${API}/wallet/balance`, { headers }),
        fetch(`${API}/wallet/history/${userId}`, { headers }),
      ]);

      const balanceData = await balanceRes.json();
      const historyData = await historyRes.json();

      if (balanceRes.status === 401 || historyRes.status === 401) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      if (!balanceRes.ok || !balanceData.success) {
        throw new Error(
          balanceData.message || "Wallet balance load nahi hua"
        );
      }

      if (!historyRes.ok || !historyData.success) {
        throw new Error(
          historyData.message || "Wallet history load nahi hui"
        );
      }

      const currentBalance = Number(balanceData.wallet || 0);

      setBalance(currentBalance);
      setHistory(historyData.history || []);

      setUser((previousUser) => {
        if (!previousUser) return previousUser;

        const updatedUser = {
          ...previousUser,
          wallet: currentBalance,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        return updatedUser;
      });
    } catch (err) {
      console.error("Wallet loading error:", err);
      setError(err.message || "Wallet data load nahi hua");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser || !getToken()) {
        window.location.href = "/login";
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      const userId = getUserId(parsedUser);

      if (!userId) {
        window.location.href = "/login";
        return;
      }

      setUser(parsedUser);
      fetchWalletData(userId);
    } catch (err) {
      console.error("User loading error:", err);
      window.location.href = "/login";
    }
  }, [fetchWalletData]);

  const totalCredit = history
    .filter((item) =>
      ["Credit", "Refund", "Commission"].includes(item.type)
    )
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalDebit = history
    .filter((item) => item.type === "Debit")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
      <Sidebar />

      <section className="flex-1 min-w-0 p-5 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Wallet
          </h1>

          <p className="text-gray-300 mt-2">
            Manage your wallet balance and transaction history
          </p>
        </div>

        {/* Wallet Balance */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 md:p-8 shadow-2xl max-w-xl border border-white/10">
          <p className="text-lg text-blue-100">
            Available Balance
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            ₹{balance.toFixed(2)}
          </h1>

          <button
            type="button"
            disabled
            className="mt-8 w-full sm:w-auto rounded-xl bg-white/20 px-6 py-3 font-bold text-white cursor-not-allowed opacity-80"
          >
            Add Money — Coming Soon
          </button>

          <p className="mt-3 text-xs text-blue-100">
            Online wallet recharge will be available after payment gateway integration.
          </p>
        </div>

        {/* Credit and Debit Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-4xl">
          <div className="rounded-3xl bg-white/10 p-6 border border-white/10">
            <p className="text-gray-300 text-lg">Total Credit</p>

            <h2 className="text-4xl font-bold text-green-400 mt-4">
              ₹{totalCredit.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 border border-white/10">
            <p className="text-gray-300 text-lg">Total Debit</p>

            <h2 className="text-4xl font-bold text-red-400 mt-4">
              ₹{totalDebit.toFixed(2)}
            </h2>
          </div>
        </div>

        {/* Wallet History */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="text-3xl font-bold text-white">
              Wallet History
            </h2>

            <button
              type="button"
              onClick={() => {
                const userId = getUserId(user);
                if (userId) fetchWalletData(userId);
              }}
              disabled={loading}
              className="rounded-xl bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-red-300 mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4 max-w-4xl">
            {loading && (
              <p className="text-gray-300">
                Loading wallet data...
              </p>
            )}

            {!loading && !error && history.length === 0 && (
              <div className="rounded-2xl bg-white/10 p-5 border border-white/10 text-gray-300">
                No wallet history found
              </div>
            )}

            {!loading &&
              history.map((item) => {
                const isCredit = [
                  "Credit",
                  "Refund",
                  "Commission",
                ].includes(item.type);

                return (
                  <div
                    key={item._id}
                    className="rounded-2xl bg-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 hover:bg-white/15 transition"
                  >
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white text-lg">
                        {item.service} - {item.type}
                      </h3>

                      <p className="text-gray-400 text-sm mt-1">
                        {item.remark || "Wallet transaction"}
                      </p>

                      <p className="text-gray-500 text-xs mt-1">
                        {new Date(item.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <h2
                      className={`font-bold text-2xl whitespace-nowrap ${
                        isCredit ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {isCredit ? "+" : "-"} ₹
                      {Number(item.amount || 0).toFixed(2)}
                    </h2>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
    </main>
  );
}
