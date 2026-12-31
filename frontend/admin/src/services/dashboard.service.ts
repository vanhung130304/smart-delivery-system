
import type { DashboardData } from "@/types/dashboard";
import { mockDashboardData } from "@/mocks/dashboard.mock";

export const dashboardService = {
  async getOverview(): Promise<DashboardData> {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 400);
    });

    return mockDashboardData;
  },
};
