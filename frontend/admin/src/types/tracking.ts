
export type Coordinates = [number, number];

export type ShipperStatus =
  | "AVAILABLE"
  | "DELIVERING"
  | "OFFLINE";

export interface ShipperLocation {
  id: number;
  employeeCode: string;
  name: string;
  phone: string;
  vehiclePlate: string;
  status: ShipperStatus;
  latitude: number;
  longitude: number;
  activeOrders: number;
  currentOrderCode: string | null;
}

export interface DeliveryPoint {
  id: number;
  orderCode: string;
  type: "PICKUP" | "DELIVERY";
  address: string;
  latitude: number;
  longitude: number;
}

export interface DeliveryRoute {
  id: number;
  shipperId: number;
  orderCode: string;
  coordinates: Coordinates[];
}

export interface TrackingData {
  shippers: ShipperLocation[];
  points: DeliveryPoint[];
  routes: DeliveryRoute[];
}
