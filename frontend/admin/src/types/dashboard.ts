
export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  deliveringOrders: number;
  completedOrders: number;
}

export interface OrderTrend {
  date: string;
  total: number;
  completed: number;
}

export interface DeliveryStatus {
  name: string;
  value: number;
  color: string;
}

export type OrderStatus =
  | "WAITING_ASSIGNMENT"
  | "ASSIGNED"
  | "DELIVERING"
  | "DELIVERED"
  | "FAILED";

export interface RecentOrder {
  id: number;
  orderCode: string;
  customerName: string;
  destination: string;
  shipperName: string | null;
  status: OrderStatus;
  createdAt: string;
}

export interface DashboardData {
  stats: DashboardStats;
  orderTrends: OrderTrend[];
  deliveryStatuses: DeliveryStatus[];
  recentOrders: RecentOrder[];
}
