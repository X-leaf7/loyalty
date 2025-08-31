export type RewardStatus = "active" | "inactive" | "expired"

export interface Reward {
    id: string // UUID
    business_id: string // UUID
    business_name: string
    name: string
    description?: string | null
    logo_url?: string
    points_required: number
    limit?: number | null
    status: RewardStatus
    expiry_date?: string | null // ISO 8601 string (e.g., "2025-12-31T23:59:59Z")
    created_at: string // ISO 8601 date string
    updated_at: string // ISO 8601 date string
  }
  