"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  Wallet,
  LogOut,
  LayoutDashboard,
  Smartphone,
  ReceiptText,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem("user");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();
    window.addEventListener("storage", loadUser);

    return () => window.removeEventListener("storage", loadUser);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setMenuOpen(false);
    router.push("/login");
  };

  const navLinks = [
    {
      name: "Recharge",
      href: "/recharge",
      icon: Smartphone,
    },
    {
      name: "Wallet",
      href: "/wallet",
      icon: Wallet,
    },
    {
      name: "Transactions",
      href: "/transactions",
      icon: ReceiptText,
    },
  ];

  const isActive = (href) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b border-indigo-100/70 bg-white/90 shadow-[0_4px_25px_rgba(79,70,229,0.06)] backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 shadow-lg shadow-indigo-200 transition-transform duration-300 group-hover:rotate-6">
            <Sparkles size={23} className="text-white" />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-[23px] font-black tracking-tight text-slate-900">
              Recharge<span className="text-indigo-600">F</span>
            </span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[2.5px] text-slate-400">
              Smart Digital Payments
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 lg:flex">

          <Link
            href="/#services"
            className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
          >
            Services
          </Link>

          {user &&
            navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive(item.href)
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  <Icon size={17} />
                  {item.name}
                </Link>
              );
            })}
        </div>

        {/* DESKTOP USER ACTIONS */}
        <div className="hidden items-center gap-3 md:flex">

          {user ? (
            <>
              <div className="flex items-center gap-2 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 px-4 py-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <Wallet size={17} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Wallet Balance
                  </p>
                  <p className="text-sm font-extrabold text-indigo-700">
                    ₹ {Number(user?.wallet || 0).toFixed(2)}
                  </p>
                </div>
              </div>

              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get Started
                <ChevronRight className="ml-1 inline" size={16} />
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-700 transition hover:bg-indigo-100 md:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-indigo-100 bg-white px-4 pb-5 pt-4 shadow-xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">

            <Link
              href="/#services"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              Services
            </Link>

            {user ? (
              <>
                {navLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition ${
                        isActive(item.href)
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                      }`}
                    >
                      <Icon size={19} />
                      {item.name}
                    </Link>
                  );
                })}

                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-bold text-white shadow-md shadow-indigo-200"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <div className="mt-2 flex items-center justify-between rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                      <Wallet size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Available Balance
                      </p>
                      <p className="text-lg font-black text-indigo-700">
                        ₹ {Number(user?.wallet || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Sparkles size={21} className="text-violet-500" />
                </div>

                <button
                  onClick={handleLogout}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-bold text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-indigo-200 py-3 text-center font-bold text-indigo-700 transition hover:bg-indigo-50"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-center font-bold text-white shadow-md"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}