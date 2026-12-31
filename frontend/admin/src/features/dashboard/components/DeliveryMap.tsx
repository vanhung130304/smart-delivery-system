
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import {
  MapPin,
  Maximize2,
  RefreshCw,
} from "lucide-react";

import {
  Alert,
  Button,
  Select,
  Spin,
} from "antd";

import { useTracking } from "@/hooks/useTracking";
import type { ShipperStatus } from "@/types/tracking";

const DeliveryMapContent = dynamic(
  () => import("./DeliveryMapContent"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-gray-50">
        <Spin />
      </div>
    ),
  }
);

type StatusFilter = "ALL" | ShipperStatus;

export default function DeliveryMap() {
  const {
    data,
    loading,
    error,
    refresh,
  } = useTracking();

  const [status, setStatus] =
    useState<StatusFilter>("ALL");

  const filteredData = data
    ? {
        ...data,

        shippers: data.shippers.filter(
          (shipper) =>
            status === "ALL" ||
            shipper.status === status
        ),

        routes: data.routes.filter((route) =>
          data.shippers.some(
            (shipper) =>
              shipper.id === route.shipperId &&
              (
                status === "ALL" ||
                shipper.status === status
              )
          )
        ),
      }
    : null;

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white">

      {/* Header bản đồ */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <div className="flex items-center gap-2">
            <MapPin
              size={19}
              className="text-gray-600"
            />

            <h2 className="text-base font-semibold text-gray-800">
              Bản đồ giám sát giao nhận
            </h2>
          </div>

          <p className="mt-1 text-xs text-gray-400">
            Theo dõi nhân viên và tuyến đường vận chuyển
          </p>
        </div>

        {/* Bộ lọc và thao tác */}
        <div className="flex flex-wrap items-center gap-2">
          <Select<StatusFilter>
            value={status}
            onChange={setStatus}
            style={{ width: 165 }}
            options={[
              {
                value: "ALL",
                label: "Tất cả trạng thái",
              },
              {
                value: "AVAILABLE",
                label: "Sẵn sàng",
              },
              {
                value: "DELIVERING",
                label: "Đang giao",
              },
              {
                value: "OFFLINE",
                label: "Ngoại tuyến",
              },
            ]}
          />

          <Button
            aria-label="Làm mới bản đồ"
            icon={<RefreshCw size={16} />}
            loading={loading}
            onClick={() => void refresh()}
          />

          <Link
            href="/tracking"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 hover:bg-gray-50"
          >
            <Maximize2 size={16} />
            Chi tiết
          </Link>
        </div>
      </div>

      {/* Thông báo lỗi */}
      {error && (
        <div className="px-5 pb-3">
          <Alert
            type="error"
            title={error}
            showIcon
          />
        </div>
      )}

      {/* Hiển thị bản đồ */}
      <div className="relative isolate z-0 h-[420px] bg-gray-100">
        {filteredData ? (
          <DeliveryMapContent data={filteredData} />
        ) : (
          <div className="flex h-full items-center justify-center">
            {loading ? (
              <Spin size="large" />
            ) : (
              <span className="text-gray-500">
                Không có dữ liệu bản đồ
              </span>
            )}
          </div>
        )}
      </div>

      {/* Chú thích bản đồ */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-100 px-5 py-4 text-xs text-gray-600">
        {[
          ["#10B981", "Sẵn sàng"],
          ["#2563EB", "Đang giao"],
          ["#94A3B8", "Ngoại tuyến"],
          ["#F59E0B", "Điểm lấy hàng"],
          ["#EF4444", "Điểm giao hàng"],
        ].map(([color, label]) => (
          <div
            key={label}
            className="flex items-center gap-2"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />

            {label}
          </div>
        ))}

        <span className="ml-auto text-gray-400">
          Dữ liệu demo
        </span>
      </div>
    </section>
  );
}
