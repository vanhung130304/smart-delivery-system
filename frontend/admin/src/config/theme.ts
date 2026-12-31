
import type { ThemeConfig } from "antd";

export const colors = {
  primary: "#2563EB",
  sidebar: "#26282D",
  sidebarHover: "#363940",
  sidebarActive: "#454951",
  sidebarText: "#C5C7CD",
  sidebarMuted: "#92959E",

  background: "#F4F6F9",
  surface: "#FFFFFF",
  text: "#26282D",
  textSecondary: "#64748B",
  border: "#E5E7EB",

  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
};

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    colorSuccess: colors.success,
    colorWarning: colors.warning,
    colorError: colors.error,
    colorText: colors.text,
    colorTextSecondary: colors.textSecondary,
    colorBgLayout: colors.background,
    colorBgContainer: colors.surface,
    colorBorder: colors.border,
    fontFamily: "'Inter Variable', Arial, sans-serif",
    fontSize: 14,
    borderRadius: 8,
    controlHeight: 38,
  },

  components: {
    Layout: {
      siderBg: colors.sidebar,
      headerBg: colors.surface,
      bodyBg: colors.background,
      footerBg: colors.background,
    },

    Menu: {
      darkItemBg: colors.sidebar,
      darkItemColor: colors.sidebarText,
      darkItemHoverBg: colors.sidebarHover,
      darkItemSelectedBg: colors.sidebarActive,
      darkItemSelectedColor: "#FFFFFF",
      darkGroupTitleColor: colors.sidebarMuted,
      darkSubMenuItemBg: colors.sidebar,
      itemHeight: 42,
      itemBorderRadius: 6,
      itemMarginInline: 10,
    },

    Table: {
      headerBg: "#F8FAFC",
      headerColor: "#475569",
      rowHoverBg: "#F8FAFC",
      cellPaddingBlock: 14,
    },

    Button: {
      primaryShadow: "none",
      fontWeight: 500,
    },

    Card: {
      borderRadiusLG: 10,
    },

    Input: {
      activeShadow: "none",
    },
  },
};
