
"use client";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  ScaleControl,
} from "react-leaflet";

import type {
  TrackingData,
  ShipperStatus,
} from "@/types/tracking";

interface Props {
  data: TrackingData;
}

const statusConfig = {
  AVAILABLE: {
    label: "Sẵn sàng",
    color: "#10B981",
  },
  DELIVERING: {
    label: "Đang giao hàng",
    color: "#2563EB",
  },
  OFFLINE: {
    label: "Ngoại tuyến",
    color: "#94A3B8",
  },
};

function createShipperIcon(status: ShipperStatus) {
  const color = statusConfig[status].color;

  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:36px;
        height:36px;
        background:${color};
        border:3px solid white;
        border-radius:50%;
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 2px 8px rgba(0,0,0,0.25);
      ">
        <svg width="19" height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <path d="M1 3h15v13H1z"/>
          <path d="M16 8h4l3 3v5h-7z"/>
          <circle cx="5.5" cy="18" r="2.5"/>
          <circle cx="18.5" cy="18" r="2.5"/>
        </svg>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

function createPointIcon(
  type: "PICKUP" | "DELIVERY"
) {
  const color =
    type === "PICKUP" ? "#F59E0B" : "#EF4444";

  const label = type === "PICKUP" ? "P" : "D";

  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:30px;
        height:30px;
        border-radius:8px;
        background:${color};
        color:white;
        border:2px solid white;
        font-weight:700;
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 2px 6px rgba(0,0,0,0.2);
      ">
        ${label}
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  });
}

export default function DeliveryMapContent({
  data,
}: Props) {
  return (
    <MapContainer
      center={[21.0285, 105.8155]}
      zoom={13}
      scrollWheelZoom={false}
      style={{
        height: "100%",
        width: "100%",
      }}
    >
      {/* Bản đồ nền */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ScaleControl position="bottomleft" />

      {/* Tuyến đường vận chuyển */}
      {data.routes.map((route) => (
        <Polyline
          key={route.id}
          positions={route.coordinates}
          pathOptions={{
            color: "#2563EB",
            weight: 5,
            opacity: 0.8,
            dashArray: "10 8",
          }}
        >
          <Popup>
            Tuyến đường: {route.orderCode}
            <br />
            Tuyến đường minh họa
          </Popup>
        </Polyline>
      ))}

      {/* Điểm lấy hàng và giao hàng */}
      {data.points.map((point) => (
        <Marker
          key={`point-${point.id}`}
          position={[
            point.latitude,
            point.longitude,
          ]}
          icon={createPointIcon(point.type)}
        >
          <Popup>
            <div className="min-w-[180px]">
              <strong>
                {point.type === "PICKUP"
                  ? "Điểm lấy hàng"
                  : "Điểm giao hàng"}
              </strong>

              <p>{point.orderCode}</p>
              <p>{point.address}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Vị trí nhân viên giao hàng */}
      {data.shippers.map((shipper) => (
        <Marker
          key={`shipper-${shipper.id}`}
          position={[
            shipper.latitude,
            shipper.longitude,
          ]}
          icon={createShipperIcon(shipper.status)}
        >
          <Popup>
            <div className="min-w-[200px]">
              <div className="text-base font-bold">
                {shipper.name}
              </div>

              <div className="mt-1 text-xs text-gray-500">
                {shipper.employeeCode}
              </div>

              <div
                className="mt-2 font-semibold"
                style={{
                  color:
                    statusConfig[shipper.status].color,
                }}
              >
                {statusConfig[shipper.status].label}
              </div>

              <hr className="my-2 border-gray-200" />

              <p>Điện thoại: {shipper.phone}</p>

              <p>Biển số: {shipper.vehiclePlate}</p>

              <p>
                Đơn đang phụ trách: {shipper.activeOrders}
              </p>

              <p>
                Đơn hiện tại:{" "}
                {shipper.currentOrderCode || "Không có"}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
