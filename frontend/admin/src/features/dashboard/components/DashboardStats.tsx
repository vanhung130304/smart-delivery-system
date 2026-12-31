
import {
  Package,
  Clock3,
  Truck,
  CircleCheck,
} from "lucide-react";

import type {
  DashboardStats as DashboardStatsType,
} from "@/types/dashboard";

interface Props {
  stats: DashboardStatsType;
}

export default function DashboardStats({
  stats,
}: Props) {
  const cards = [
    {
      title: "Tổng đơn hàng",
      value: stats.totalOrders,
      icon: Package,
      color: "text-blue-600",
      background: "bg-blue-50",
      description: "Tổng số đơn hàng trên hệ thống",
    },
    {
      title: "Chờ điều phối",
      value: stats.pendingOrders,
      icon: Clock3,
      color: "text-amber-600",
      background: "bg-amber-50",
      description: "Đơn hàng cần được phân công",
    },
    {
      title: "Đang vận chuyển",
      value: stats.deliveringOrders,
      icon: Truck,
      color: "text-indigo-600",
      background: "bg-indigo-50",
      description: "Đơn hàng đang được giao",
    },
    {
      title: "Giao thành công",
      value: stats.completedOrders,
      icon: CircleCheck,
      color: "text-emerald-600",
      background: "bg-emerald-50",
      description: "Đơn hàng đã hoàn thành",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-gray-500">
                {card.title}
              </p>

              <div
                className={`rounded-xl p-3 ${card.background} ${card.color}`}
              >
                <Icon size={22} strokeWidth={1.8} />
              </div>
            </div>

            <p className="mt-3 text-[30px] font-bold tracking-tight text-gray-800">
              {card.value.toLocaleString("vi-VN")}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {card.description}
            </p>
          </div>    
        );
      })}
    </div>
  );
}
