export interface Tier {
    id: string
    business_id: string
    business_name: string
    description?: string
    name: TierName
    min_points: number
    max_points: number
    benefits: string
    created_at: string
    updated_at: string
}

export type TierName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
