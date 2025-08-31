export type TransactionType = "earn" | "spend" | "adjustment"

export interface MemberTransaction {
  id: string // UUID
  business_id: string // UUID
  member_id: string // UUID
  tx_type: TransactionType
  source?: string | null
  adjusted_points: number
  related_reward_id?: string | null // UUID
  related_member_event_id?: string | null // UUID
  related_reward_name?: string | null
  related_event_name?: string | null
  business_name: string
  member_name?: string
  member_email: string
  notes?: string | null
  created_at: string // ISO 8601 date string
  updated_at: string // ISO 8601 date string
}
