import { Reward } from "./reward"

export interface RewardCreate {
    business_id: string; // UUID
    name: string;
    description?: string | null;
    points_required: number;
    limit?: number | null;
    status?: "active" | "inactive" | "expired"; // default: "active"
    expiry_date?: string | null; // ISO 8601 string, e.g., "2025-06-01T12:00:00Z"
}

export interface RewardUpdate {
    name?: string;
    description?: string | null;
    points_required?: number;
    limit?: number | null;
    status?: "active" | "inactive" | "expired";
    expiry_date?: string | null; // ISO 8601 date string
}

export interface FetchRewardsResponse {
    total_count: number
    rewards: Reward[]
}

export interface RewardService {
    getRewards(
        business_id?: string,
        skip?: number,
        limit?: number
    ): Promise<FetchRewardsResponse>
    createReward(data: FormData): Promise<Reward>
    getRewardById(rewardId: string): Promise<Reward>
    editReward(rewardId: string, data: FormData | RewardUpdate): Promise<Reward>
}
