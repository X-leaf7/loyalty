export interface Member {
  id: string
  user_id: string
  full_name: string
  email: string
  role: string
  business_name: string
  phone: string
  tier_name?: string
  points_balance: number
  last4_digits?: string
  card_status?: CardStatus
  created_at: string
  last_login: string
}

export interface MemberDetail extends Member {
  status: UserStatus
}

export enum UserStatus {
  active = "active",
  inactive = "inactive",
}

export enum CardStatus {
  active = "active",
  inactive = "inactive",
}
