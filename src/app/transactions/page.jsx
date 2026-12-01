"use client";

import { useEffect, useState } from "react";

import Sidebar from "../../Components/Sidebar";
import api from "@/lib/api";

export default function TransactionsPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setLoading(false);
        return;
      }

      const user = JSON.parse(storedUser);
      const userId = user._id || user.id;

      const response = await api.get(
        `/recharge/history/${userId}`
      );

      setHistory(response.data.history || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    if (status === "Success") {
      return "bg-green-500/20 text-green-400";
    }

    if (status === "Pending") {
      return "bg-yellow-500/20 text-yellow-400";
    }

    return "bg-red-500/20 text-red-400";
  };

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Sidebar />

      <section className="flex-1 p-4 lg:p-8 overflow-hidden">
        <div className="glass border border-white/10 rounded-3xl p-5 shadow-xl mb-8">
          <h1 className="text-2xl lg:text-4xl font-bold text-white">
            Transactions
          </h1>

          <p className="text-gray-400 mt-2">
            View all recharge history 🚀
          </p>
        </div>

        <div className="glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-white/10">
                <tr>
                  <th className="text-left text-white px-6 py-4">
                    Mobile
                  </th>

                  <th className="text-left text-white px-6 py-4">
                    Operator
                  </th>

                  <th className="text-left text-white px-6 py-4">
                    Amount
                  </th>

                  <th className="text-left text-white px-6 py-4">
                    Status
                  </th>

                  <th className="text-left text-white px-6 py-4">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center text-gray-300 py-10"
                    >
                      Loading...
                    </td>
                  </tr>
                ) : history.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center text-gray-400 py-10"
                    >
                      No Transactions Found
                    </td>
                  </tr>
                ) : (
                  history.map((item) => (
                    <tr
                      key={item._id}
                      className="border-t border-white/10 hover:bg-white/5 transition"
                    >
                      <td className="px-6 py-4 text-gray-300">
                        {item.mobile}
                      </td>

                      <td className="px-6 py-4 text-gray-300">
                        {item.operator}
                      </td>

                      <td className="px-6 py-4 text-green-400 font-bold">
                        ₹ {item.amount}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`${getStatusClass(
                            item.status
                          )} px-4 py-1 rounded-full text-sm`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-gray-400">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleString()
                          : "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}