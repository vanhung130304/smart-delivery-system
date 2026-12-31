
import type { DashboardData } from "@/types/dashboard";

export const mockDashboardData: DashboardData = {
  stats: {
    totalOrders: 1248,
    pendingOrders: 86,
    deliveringOrders: 142,
    completedOrders: 1020,
  },

  orderTrends: [
    { date: "T2", total: 120, completed: 95 },
    { date: "T3", total: 165, completed: 135 },
    { date: "T4", total: 145, completed: 110 },
    { date: "T5", total: 190, completed: 160 },
    { date: "T6", total: 175, completed: 145 },
    { date: "T7", total: 245, completed: 205 },
    { date: "CN", total: 208, completed: 170 },
  ],

  deliveryStatuses: [
    {
      name: "Giao thành công",
      value: 1020,
      color: "#10B981",
    },
    {
      name: "Đang giao",
      value: 142,
      color: "#2563EB",
    },
    {
      name: "Chờ điều phối",
      value: 86,
      color: "#F59E0B",
    },
  ],

  recentOrders: [
    {
      id: 1,
      orderCode: "SDMS-00001",
      customerName: "Nguyễn Văn An",
      destination: "Cầu Giấy, Hà Nội",
      shipperName: "Trần Văn Nam",
      status: "DELIVERED",
      createdAt: "2026-12-23T08:30:00+07:00",
    },
    {
      id: 2,
      orderCode: "SDMS-00002",
      customerName: "Trần Thị Mai",
      destination: "Nam Từ Liêm, Hà Nội",
      shipperName: "Lê Văn Minh",
      status: "DELIVERING",
      createdAt: "2026-12-23T09:15:00+07:00",
    },
    {
      id: 3,
      orderCode: "SDMS-00003",
      customerName: "Lê Hoàng Anh",
      destination: "Thanh Xuân, Hà Nội",
      shipperName: null,
      status: "WAITING_ASSIGNMENT",
      createdAt: "2026-12-23T10:00:00+07:00",
    },
    {
      id: 4,
      orderCode: "SDMS-00004",
      customerName: "Phạm Minh Đức",
      destination: "Đống Đa, Hà Nội",
      shipperName: "Nguyễn Văn Hùng",
      status: "ASSIGNED",
      createdAt: "2026-12-23T10:30:00+07:00",
    },
    {
      id: 5,
      orderCode: "SDMS-00005",
      customerName: "Hoàng Thu Hà",
      destination: "Hai Bà Trưng, Hà Nội",
      shipperName: "Trần Văn Nam",
      status: "DELIVERED",
      createdAt: "2026-12-23T11:20:00+07:00",
    },
  ],
};
