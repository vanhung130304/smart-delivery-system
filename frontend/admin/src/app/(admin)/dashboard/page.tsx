
"use client";

import { RefreshCw, CalendarDays } from "lucide-react";
import { Alert, Button, Skeleton, Tag } from "antd";
import dayjs from "dayjs";
import { useDashboard } from "@/hooks/useDashboard";
import DeliveryMap from "@/features/dashboard/components/DeliveryMap";
import DashboardStats from "@/features/dashboard/components/DashboardStats";
import OrderChart from "@/features/dashboard/components/OrderChart";
import DeliveryStatusChart from "@/features/dashboard/components/DeliveryStatusChart";
import RecentOrders from "@/features/dashboard/components/RecentOrders";

export default function DashboardPage() {
  const {
    data,
    loading,
    error,
    refresh,
  } = useDashboard();

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs font-semibold tracking-wider text-gray-400">
              TRUNG TÂM ĐIỀU HÀNH
            </span>

            <Tag color="default">
              Demo
            </Tag>
          </div>

          <h1 className="text-[26px] font-bold tracking-tight text-gray-800">
            Tổng quan vận hành
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Giám sát và quản lý hoạt động giao nhận hàng hóa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600">
            <CalendarDays size={17} />
            {dayjs().format("DD/MM/YYYY")}
          </div>

          <Button
            icon={<RefreshCw size={16} />}
            loading={loading}
            onClick={() => void refresh()}
          >
            Làm mới
          </Button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <Alert
          type="error"
          title={error}
          showIcon
        />
      )}

      {/* Loading */}
      {loading && !data && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-white p-5"
              >
                <Skeleton active paragraph={{ rows: 2 }} />
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white p-6">
            <Skeleton active paragraph={{ rows: 8 }} />
          </div>
        </div>
      )}

      {/* Dashboard content */}
      {data && (
        <>
          <DashboardStats stats={data.stats} />
          <DeliveryMap />
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-2">
              <OrderChart data={data.orderTrends} />
            </div>

            <DeliveryStatusChart
              data={data.deliveryStatuses}
            />
          </div>

          <RecentOrders data={data.recentOrders} />
        </>
      )}
    </div>
  );
}
