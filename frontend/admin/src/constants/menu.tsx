
import {
  LayoutDashboard,
  Package,
  GitBranch,
  Route,
  MapPin,
  Users,
  ContactRound,
  Truck,
  Map,
  Wallet,
  ChartNoAxesCombined,
  UserRound,
  ShieldCheck,
  History,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const adminMenuGroups: MenuGroup[] = [
  {
    title: "TỔNG QUAN",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "VẬN HÀNH",
    items: [
      { label: "Đơn hàng", path: "/orders", icon: Package },
      { label: "Điều phối giao nhận", path: "/dispatch", icon: GitBranch },
      { label: "Tuyến đường", path: "/routes", icon: Route },
      { label: "Theo dõi trực tuyến", path: "/tracking", icon: MapPin },
    ],
  },
  {
    title: "NGUỒN LỰC",
    items: [
      { label: "Khách hàng", path: "/customers", icon: Users },
      { label: "Nhân viên giao hàng", path: "/shippers", icon: ContactRound },
      { label: "Phương tiện", path: "/vehicles", icon: Truck },
      { label: "Khu vực giao hàng", path: "/service-areas", icon: Map },
    ],
  },
  {
    title: "TÀI CHÍNH",
    items: [
      { label: "Chi phí giao nhận", path: "/costs", icon: Wallet },
      { label: "Báo cáo thống kê", path: "/reports", icon: ChartNoAxesCombined },
    ],
  },
  {
    title: "HỆ THỐNG",
    items: [
      { label: "Tài khoản", path: "/users", icon: UserRound },
      { label: "Phân quyền", path: "/permissions", icon: ShieldCheck },
      { label: "Nhật ký hoạt động", path: "/activity-logs", icon: History },
      { label: "Cấu hình hệ thống", path: "/settings", icon: Settings },
    ],
  },
];
