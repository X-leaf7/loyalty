import { delay } from "@/shared/utils/delay"

import type { DashboardMetrics } from "../types/dashboard"

// Mock metrics data
const mockMetrics: DashboardMetrics = {
  totalMembers: {
    value: "1,234",
    change: "+20%",
    trend: "up",
  },
  activePoints: {
    value: "45.2K",
    change: "+12%",
    trend: "up",
  },
  rewardsClaimed: {
    value: "342",
    change: "+8%",
    trend: "up",
  },
  revenueImpact: {
    value: "$12.4K",
    change: "+15%",
    trend: "up",
  },
}

// API methods
export const metricsService = {
  async getMetrics(): Promise<DashboardMetrics> {
    await delay(1000)
    return { ...mockMetrics }
  },
}
