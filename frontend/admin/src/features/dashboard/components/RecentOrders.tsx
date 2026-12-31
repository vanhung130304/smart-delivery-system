
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

import type {
  RecentOrder,
  OrderStatus,
} from "@/types/dashboard";

interface Props {
  data: RecentOrder[];
}

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string }
> = {
  WAITING_ASSIGNMENT: {
    label: "Chờ điều phối",
    color: "orange",
  },
  ASSIGNED: {
    label: "Đã phân công",
    color: "purple",
  },
  DELIVERING: {
    label: "Đang giao",
    color: "blue",
  },
  DELIVERED: {
    label: "Thành công",
    color: "green",
  },
  FAILED: {
    label: "Thất bại",
    color: "red",
  },
};

const columns: ColumnsType<RecentOrder> = [
  {
    title: "Mã đơn hàng",
    dataIndex: "orderCode",
    render: (value: string) => (
      <span className="font-semibold text-blue-600">
        #{value}
      </span>
    ),
  },
  {
    title: "Khách hàng",
    dataIndex: "customerName",
  },
  {
    title: "Điểm giao hàng",
    dataIndex: "destination",
  },
  {
    title: "Nhân viên giao hàng",
    dataIndex: "shipperName",
    render: (value: string | null) =>
      value || "Chưa phân công",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    render: (status: OrderStatus) => (
      <Tag color={statusConfig[status].color}>
        {statusConfig[status].label}
      </Tag>
    ),
  },
  {
    title: "Thời gian tạo",
    dataIndex: "createdAt",
    render: (value: string) =>
      dayjs(value).format("DD/MM/YYYY HH:mm"),
  },
];

export default function RecentOrders({
  data,
}: Props) {
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <h2 className="text-base font-semibold text-gray-800">
            Đơn hàng gần đây
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Theo dõi các đơn hàng mới nhất
          </p>
        </div>

        <Link
          href="/orders"
          className="flex items-center gap-1 text-sm font-medium !text-blue-600"
        >
          Xem tất cả
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        scroll={{ x: 900 }}
      />
    </section>
  );
}
