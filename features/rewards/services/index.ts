import { handleFetch } from "@/shared/lib"
import {
    Reward,
    RewardCreate,
    RewardUpdate,
    RewardService,
    FetchRewardsResponse
} from "../types"

export const rewardService: RewardService = {
    async getRewards(
        business_id?: string,
        skip?: number,
        limit?: number
    ): Promise<FetchRewardsResponse> {
        const params = new URLSearchParams()
        if (business_id !== undefined) params.append("business_id", business_id)
        if (skip !== undefined) params.append("skip", skip.toString())
        if (limit !== undefined) params.append("limit", limit.toString())

        return await handleFetch(`/api/rewards?${params.toString()}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
    },

    async createReward(data: FormData | RewardCreate): Promise<Reward> {
        const isFormData = data instanceof FormData

        return await handleFetch("/api/rewards", {
            method: "POST",
            ...(isFormData
                ? { body: data }
                : {
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                }),
        })
    },

    async getRewardById(rewardId: string): Promise<Reward> {
        return await handleFetch(`/api/rewards/${rewardId}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
    },

    async editReward(rewardId: string, data: RewardUpdate | FormData): Promise<Reward> {
        const isFormData = data instanceof FormData

        console.log('is form data: ', isFormData)
        return await handleFetch(`/api/rewards/${rewardId}`, {
            method: "PATCH",
            ...(isFormData
                ? { body: data }
                : {
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                }
            )
        })
    }
}
