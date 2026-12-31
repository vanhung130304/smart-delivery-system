
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Truck, ChevronRight } from "lucide-react";
import { adminMenuGroups } from "@/constants/menu";

interface SidebarProps {
  collapsed: boolean;
}

export default function Sidebar({
  collapsed,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`
        sticky top-0 flex h-screen shrink-0 flex-col
        bg-[#26282D] text-white
        transition-[width] duration-300
        ${collapsed ? "w-[76px]" : "w-[252px]"}
      `}
    >
      {/* Logo */}
      <Link
        href="/dashboard"
        className="flex h-[80px] shrink-0 items-center gap-3 border-b border-white/10 px-5"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
          <Truck size={23} />
        </div>

        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-xl font-bold tracking-wide text-white">
              SDMS
            </div>
            <div className="whitespace-nowrap text-[10px] text-gray-400">
              LOGISTICS MANAGEMENT
            </div>
          </div>
        )}
      </Link>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">
        {adminMenuGroups.map((group) => (
          <div key={group.title} className="mb-6">
            {!collapsed ? (
              <div className="mb-2 px-3 text-[10px] font-semibold tracking-widest text-[#92959E]">
                {group.title}
              </div>
            ) : (
              <div className="mx-3 mb-3 border-t border-white/10" />
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                const active =
                  pathname === item.path ||
                  pathname.startsWith(`${item.path}/`);

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={`
                      relative flex h-10 items-center gap-3
                      rounded-lg transition-colors duration-200
                      ${collapsed ? "justify-center px-0" : "px-3"}
                      ${
                        active
                          ? "bg-[#454951] !text-white font-medium"
                          : "!text-[#C5C7CD] hover:bg-[#363940] hover:!text-white"
                      }
                    `}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                      className="shrink-0"
                    />

                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate text-[13px]">
                          {item.label}
                        </span>

                        {active && (
                          <ChevronRight size={14} />
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />

          {!collapsed && (
            <div>
              <p className="text-xs text-gray-300">
                Chế độ phát triển
              </p>
              <p className="mt-1 text-[10px] text-gray-500">
                SDMS Version 1.0.0
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
