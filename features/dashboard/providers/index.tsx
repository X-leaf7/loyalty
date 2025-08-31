import { createContext, useCallback, useContext, useState } from "react"
import { GetMembersQuery, Member } from "@/features/members/types"
import { memberService } from "@/features/members/services"

import type { MetricItem, DashboardMetrics } from "../types"
import { metricsService } from "../services/metrics.service"

interface DashboardContextType {
    recentMembers: Member[]
    recentMembersTotalCount: number
    metrics: DashboardMetrics
    fetchDashboardData: (query: GetMembersQuery) => Promise<void>
    loading: boolean
}

const initialMetrics: DashboardMetrics = {
    totalMembers: {
        value: "0",
        change: "0%",
        trend: "neutral",
    },
    activePoints: {
        value: "0",
        change: "0%",
        trend: "neutral",
    },
    rewardsClaimed: {
        value: "0",
        change: "0%",
        trend: "neutral",
    },
    revenueImpact: {
        value: "$0",
        change: "0%",
        trend: "neutral",
    },
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export const DashboardProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [recentMembers, setRecentMembers] = useState<Member[]>([])
    const [recentMembersTotalCount, setRecentMembersTotalCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)
    const [metrics, setMetrics] = useState<DashboardMetrics>(initialMetrics)

    const fetchDashboardData = useCallback(async (query: GetMembersQuery) => {
        setLoading(true)
        try {
            // TODO: update query with date constraint
            const query: GetMembersQuery = {

            }
            const [metricsData, recentMembersData] = await Promise.all([
                metricsService.getMetrics(),
                memberService.getMembers(query),
            ])

            setMetrics(metricsData)
            setRecentMembers(recentMembersData.members)
            setRecentMembersTotalCount(recentMembersData.total_count)
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <DashboardContext.Provider
            value={{
                recentMembers,
                recentMembersTotalCount,
                metrics,
                fetchDashboardData,
                loading
            }}
        >
            { children }
        </DashboardContext.Provider>
    )
}

export const useDashboardContext = () => {
    const context = useContext(DashboardContext)
    if (context === undefined) {
        throw new Error("useDashboardContext must be used within a DashboardProvider")
    }

    return context
}
