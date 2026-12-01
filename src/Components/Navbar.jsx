"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Wallet, LogOut } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  };

  const isDashboard =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/wallet") ||
    pathname?.startsWith("/transactions") ||
    pathname?.startsWith("/recharge");

  return (
    <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/log.png"
            alt="RechargeF"
            width={110}
            height={25}
            className="object-contain"
            priority
          />
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/#services" className="font-semibold text-slate-600">
            Services
          </Link>

          {user && (
            <>
              <Link href="/recharge" className="font-semibold text-slate-600">
                Recharge
              </Link>

              <Link href="/wallet" className="font-semibold text-slate-600">
                Wallet
              </Link>

              <Link href="/transactions" className="font-semibold text-slate-600">
                Transactions
              </Link>
            </>
          )}

          {user ? (
            <>
              <div className="flex items-center gap-2 rounded-2xl bg-blue-50 px-5 py-3 font-bold text-blue-700">
                <Wallet size={20} />
                ₹ {user?.wallet || 0}
              </div>

              <Link
                href="/dashboard"
                className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-2xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-2xl px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-xl p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-black px-5 py-4 md:hidden">
          <div className="grid gap-3">
            <Link
              href="/#services"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-slate-200 py-3 text-center font-semibold"
            >
              Services
            </Link>

            {user ? (
              <>
                <Link href="/dashboard" className="rounded-xl bg-blue-600 py-3 text-center font-semibold text-white">
                  Dashboard
                </Link>

                <Link href="/recharge" className="rounded-xl border border-slate-200 py-3 text-center font-semibold">
                  Recharge
                </Link>

                <Link href="/wallet" className="rounded-xl border border-slate-200 py-3 text-center font-semibold">
                  Wallet
                </Link>

                <Link href="/transactions" className="rounded-xl border border-slate-200 py-3 text-center font-semibold">
                  Transactions
                </Link>

                <div className="rounded-xl bg-blue-50 py-3 text-center font-bold text-blue-700">
                  Wallet: ₹ {user?.wallet || 0}
                </div>

                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-red-500 py-3 text-center font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-xl border border-slate-200 py-3 text-center font-semibold">
                  Login
                </Link>

                <Link href="/register" className="rounded-xl bg-blue-600 py-3 text-center font-semibold text-white">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}