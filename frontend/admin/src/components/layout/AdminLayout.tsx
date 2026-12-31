
"use client";

import { useState, type ReactNode } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F4F6F9]">
      <Sidebar collapsed={collapsed} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          collapsed={collapsed}
          onToggle={() =>
            setCollapsed((previous) => !previous)
          }
        />

        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 px-6 py-4 text-xs text-gray-400">
          <span>
            © 2026 SDMS - Smart Delivery Management System
          </span>

          <span>Version 1.0.0</span>
        </footer>
      </div>
    </div>
  );
}
