"use client"

import { useEffect } from "react"
import { Users, Award, Gift, DollarSign } from "lucide-react"

import { PageHeader, LoadingSpinner } from "@/shared/components"
import { MembersTable } from "@/features/members/members-table"
import { GetMembersQuery } from "@/features/members/types"

import { MetricCard } from "./metric-card"
import { useDashboardContext } from "./providers"

export function DashboardPage() {
  const { metrics, recentMembers, recentMembersTotalCount, loading, fetchDashboardData } = useDashboardContext()

  useEffect(() => {
    const query: GetMembersQuery = {

    }
    fetchDashboardData(query)
  }, [fetchDashboardData])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Loyalty Dashboard" description="Welcome back to your loyalty program overview" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Members"
          value={metrics.totalMembers.value}
          change={metrics.totalMembers.change}
          trend={metrics.totalMembers.trend}
          description="from last month"
          icon={Users}
        />
        <MetricCard
          title="Active Points"
          value={metrics.activePoints.value}
          change={metrics.activePoints.change}
          trend={metrics.activePoints.trend}
          description="points earned"
          icon={Award}
        />
        <MetricCard
          title="Rewards Claimed"
          value={metrics.rewardsClaimed.value}
          change={metrics.rewardsClaimed.change}
          trend={metrics.rewardsClaimed.trend}
          description="from last month"
          icon={Gift}
        />
        <MetricCard
          title="Revenue Impact"
          value={metrics.revenueImpact.value}
          change={metrics.revenueImpact.change}
          trend={metrics.revenueImpact.trend}
          description="increase"
          icon={DollarSign}
        />
      </div>

      <MembersTable members={recentMembers} />
    </div>
  )
}
