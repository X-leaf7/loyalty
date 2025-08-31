"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { Reward } from "../types"
import { rewardService } from "../services"

interface RewardsContextType {
    rewards: Reward[]
    totalRewardsCount: number
    loading: boolean
    fetchRewards: (
        business_id?: string,
        skip?: number,
        limit?: number
    ) => Promise<void>
    updateRewardStatus: (
        id: string,
        status: "inactive" | "active"
    ) => Promise<void>
}

const RewardContext = createContext<RewardsContextType | undefined>(undefined)

export const RewardsProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [rewards, setRewards] = useState<Reward[]>([])
    const [totalRewardsCount, setTotalRewardsCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchRewards = useCallback(async () => {
        setLoading(true)
        try {
            const data = await rewardService.getRewards()
            setRewards(data.rewards)
            setTotalRewardsCount(data.total_count)
        } catch (error) {
            console.error("Failed to fetch rewards:", error)
        } finally {
            setLoading(false)
        }
    }, [])

    const updateRewardStatus = useCallback(async (id: string, status: "active" | "inactive") => {
        try {
            const formData = new FormData()
            formData.append('reward_status', status)
            const updated = await rewardService.editReward(id, formData)
            setRewards(prev => prev.map(r => (r.id === id ? updated : r)))
        } catch (error) {
            console.error("Failed to update reward status:", error)
            throw error
        }
    }, [])

    return (
        <RewardContext.Provider
            value={{
                rewards,
                totalRewardsCount,
                fetchRewards,
                updateRewardStatus,
                loading,
            }}
        >
            {children}
        </RewardContext.Provider>
    )
}

export function useRewardsContext() {
  const context = useContext(RewardContext)
  if (context === undefined) {
    throw new Error("useRewardsContext must be used within a RewardsProvider")
  }
  return context
}

