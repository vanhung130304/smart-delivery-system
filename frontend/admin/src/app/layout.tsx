
import type { Metadata } from "next";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "leaflet/dist/leaflet.css";

import ThemeProvider from "@/components/common/ThemeProvider";

import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "SDMS - Logistics Management",
  description: "Hệ thống quản lý và điều phối giao nhận hàng hóa thông minh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <AntdRegistry>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
