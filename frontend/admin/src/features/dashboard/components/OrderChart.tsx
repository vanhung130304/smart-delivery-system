
"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import type { OrderTrend } from "@/types/dashboard";

interface Props {
  data: OrderTrend[];
}

export default function OrderChart({ data }: Props) {
  return (
    <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-6">
        <h2 className="text-base font-semibold text-gray-800">
          Hiệu suất giao nhận
        </h2>

        <p className="mt-1 text-xs text-gray-400">
          Thống kê đơn hàng trong 7 ngày
        </p>
      </div>

      <div className="h-[300px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -15,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="totalGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#2563EB"
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor="#2563EB"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94A3B8" }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94A3B8" }}
            />

            <Tooltip />
            <Legend />

            <Area
              type="monotone"
              dataKey="total"
              name="Tổng đơn hàng"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#totalGradient)"
            />

            <Area
              type="monotone"
              dataKey="completed"
              name="Giao thành công"
              stroke="#10B981"
              strokeWidth={2.5}
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
