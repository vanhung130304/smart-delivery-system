
"use client";

import {
  useEffect,
  useState,
  useCallback,
} from "react";

import type { TrackingData } from "@/types/tracking";
import { trackingService } from "@/services/tracking.service";

export function useTracking() {
  const [data, setData] =
    useState<TrackingData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const fetchTracking = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result =
        await trackingService.getOverview();

      setData(result);
    } catch {
      setError(
        "Không thể tải dữ liệu giám sát giao nhận."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTracking();
  }, [fetchTracking]);

  return {
    data,
    loading,
    error,
    refresh: fetchTracking,
  };
}
