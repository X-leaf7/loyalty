export type VoucherStatus = "active" | "used" | "expired"
export type VoucherSource = "reward" | "manual" | "campaign" | "system"

export interface MemberVoucher {
  id: string // UUID
  name: string
  description?: string
  business_id: string // UUID
  member_id: string // UUID
  reward_id?: string // UUID
  source: VoucherSource
  business_name: string
  member_name?: string
  member_email: string
  status: VoucherStatus
  points_spent?: number
  used_at?: string
  expiry_date: string
  created_at: string // ISO 8601 datetime string
  updated_at: string // ISO 8601 datetime string
}
