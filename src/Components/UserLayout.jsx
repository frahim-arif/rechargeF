"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";

export default function UserLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Sidebar />

      <section className="flex-1 overflow-hidden p-4 lg:p-8">
        {children}
      </section>
    </main>
  );
}