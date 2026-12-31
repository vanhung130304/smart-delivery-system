
import type { TrackingData } from "@/types/tracking";
import { mockTrackingData } from "@/mocks/tracking.mock";

export const trackingService = {
  async getOverview(): Promise<TrackingData> {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 300);
    });

    return mockTrackingData;
  },
};
