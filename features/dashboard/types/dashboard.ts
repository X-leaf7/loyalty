export interface MetricItem {
  value: string
  change: string
  trend: "up" | "down" | "neutral"
}

export interface DashboardMetrics {
  totalMembers: MetricItem
  activePoints: MetricItem
  rewardsClaimed: MetricItem
  revenueImpact: MetricItem
}
