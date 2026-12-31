
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  UserRound,
} from "lucide-react";

import { Avatar, Badge, Dropdown, Input, Popover } from "antd";
import { adminMenuGroups } from "@/constants/menu";

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Header({
  collapsed,
  onToggle,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [keyword, setKeyword] = useState("");

  const allItems = adminMenuGroups.flatMap(
    (group) => group.items
  );

  const currentPage = allItems.find(
    (item) =>
      pathname === item.path ||
      pathname.startsWith(`${item.path}/`)
  );

  const searchResults = allItems.filter((item) =>
    item.label.toLowerCase().includes(
      keyword.trim().toLowerCase()
    )
  );

  return (
    <header className="sticky top-0 z-20 flex h-[72px] shrink-0 items-center justify-between gap-4 border-b border-gray-200 bg-white px-6">

      {/* Left */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Thu gọn hoặc mở rộng menu"
          className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100"
        >
          {collapsed ? (
            <PanelLeftOpen size={21} />
          ) : (
            <PanelLeftClose size={21} />
          )}
        </button>

        <div className="h-6 w-px bg-gray-200" />

        <div className="hidden items-center gap-2 text-sm lg:flex">
          <span className="text-gray-400">
            Trang chủ
          </span>

          <ChevronRight
            size={14}
            className="text-gray-400"
          />

          <span className="truncate font-medium text-gray-700">
            {currentPage?.label || "Quản trị"}
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative hidden w-[250px] xl:block">
          <Input
            prefix={
              <Search
                size={17}
                className="text-gray-400"
              />
            }
            placeholder="Tìm kiếm chức năng..."
            value={keyword}
            allowClear
            onChange={(e) => setKeyword(e.target.value)}
          />

          {keyword.trim() && (
            <div className="absolute top-full z-30 mt-2 w-full rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
              {searchResults.length ? (
                searchResults.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    className="block w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100"
                    onClick={() => {
                      router.push(item.path);
                      setKeyword("");
                    }}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <p className="p-3 text-sm text-gray-400">
                  Không tìm thấy chức năng
                </p>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <Popover
          trigger="click"
          title="Thông báo"
          content={
            <div className="w-60 py-3 text-sm text-gray-500">
              Chưa có thông báo mới.
            </div>
          }
        >
          <button
            type="button"
            aria-label="Thông báo"
            className="cursor-pointer rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <Badge count={0}>
              <Bell size={21} />
            </Badge>
          </button>
        </Popover>

        <div className="h-8 w-px bg-gray-200" />

        {/* Account */}
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "users",
                label: "Quản lý tài khoản",
                onClick: () => router.push("/users"),
              },
              {
                key: "settings",
                label: "Cấu hình hệ thống",
                onClick: () => router.push("/settings"),
              },
            ],
          }}
        >
          <button
            type="button"
            className="flex cursor-pointer items-center gap-3"
          >
            <Avatar
              size={38}
              icon={<UserRound size={19} />}
              style={{
                backgroundColor: "#E5E7EB",
                color: "#374151",
              }}
            />

            <div className="hidden text-left md:block">
              <p className="text-[13px] font-semibold text-gray-800">
                Quản trị viên
              </p>

              <p className="mt-0.5 text-[11px] text-gray-400">
                Tài khoản demo
              </p>
            </div>

            <ChevronDown
              size={15}
              className="text-gray-400"
            />
          </button>
        </Dropdown>
      </div>
    </header>
  );
}
