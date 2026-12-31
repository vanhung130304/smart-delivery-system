
"use client";

import type { ReactNode } from "react";
import { ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import { appTheme } from "@/config/theme";

interface ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  return (
    <ConfigProvider
      theme={appTheme}
      locale={viVN}
    >
      {children}
    </ConfigProvider>
  );
}
