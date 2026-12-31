
"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { DeliveryStatus } from "@/types/dashboard";

interface Props {
  data: DeliveryStatus[];
}

export default function DeliveryStatusChart({
  data,
}: Props) {
  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="text-base font-semibold text-gray-800">
        Trạng thái đơn hàng
      </h2>

      <p className="mt-1 text-xs text-gray-400">
        Phân bổ theo trạng thái vận chuyển
      </p>

      <div className="relative h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={66}
              outerRadius={90}
              paddingAngle={4}
              stroke="none"
            >
              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-800">
            {total.toLocaleString("vi-VN")}
          </span>

          <span className="text-xs text-gray-400">
            Tổng đơn hàng
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-gray-500">
                {item.name}
              </span>
            </div>

            <span className="font-semibold text-gray-700">
              {total
                ? ((item.value / total) * 100).toFixed(1)
                : "0"}
              %
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
