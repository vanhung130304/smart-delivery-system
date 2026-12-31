
"use client";

import { useCallback, useEffect, useState } from "react";

import type { DashboardData } from "@/types/dashboard";
import { dashboardService } from "@/services/dashboard.service";

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(
    null
  );

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(
    null
  );

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result =
        await dashboardService.getOverview();

      setData(result);
    } catch {
      setError("Không thể tải dữ liệu Dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDashboard();
  }, [fetchDashboard]);

  return {
    data,
    loading,
    error,
    refresh: fetchDashboard,
  };
}
