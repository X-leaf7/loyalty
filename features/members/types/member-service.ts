import type { Member, MemberDetail } from "./member"
import type { MemberEvent } from "./member-event"
import type { Voucher } from "./voucher"

export interface CreateBusinessUserPayload {
  full_name?: string
  phone?: string
  business_user_email: string
  business_user_password: string
  business_id: string
}

export interface CreateBusinessUserResponse {
  user: {
    id: string
    business_id: string
    full_name?: string
    phone?: string
    firebase_uid: string
    created_at: string
    updated_at: string
  }
  member: {
    id: string
    user_id: string
    business_id: string
    created_at: string
    updated_at: string
  }
}

export interface GetMembersQuery {
  businessId?: string
  query?: string
  skip?: number
  limit?: number
}

export interface GetMembersResponse {
  members: Member[]
  total_count: number
}

export interface UpdateMemberPayload {
  full_name?: string
  phone?: string
}

export interface UpdateUserPayload {
  full_name?: string
  phone?: string
}

export interface UpdateUserResponse {
  business_id?: string
  full_name?: string
  phone?: string
  id: string
  firebase_uid: string
  created_at: string
  updated_at: string
}

export interface GetMemberEventsResponse {
  member_events: MemberEvent[]
  total_count: number
}

export interface GetMemberVouchersResponse {
  memberVouchers: Voucher[]
  memberVouchersTotalCount: number
}

export interface AdjustMemberPointsPayload {
  delta: number
  description?: string
}

export interface AdjustMemberPointsResponse {
  member_id: string
  new_points_balance: number
}

export interface MemberService {
  createBusinessUser(payload: CreateBusinessUserPayload): Promise<CreateBusinessUserResponse>
  getMembers(query: GetMembersQuery): Promise<GetMembersResponse>
  getMember(id: string): Promise<MemberDetail>
  createMember(member: Omit<Member, "id">): Promise<Member>
  updateMember(id: string, member: UpdateMemberPayload): Promise<Member | undefined>
  updateUser(id: string, member: UpdateUserPayload): Promise<UpdateUserResponse | undefined>
  deleteMember(id: string): Promise<boolean>
  getMemberEvents(id: string): Promise<GetMemberEventsResponse>
  getMemberVouchers(id: string): Promise<GetMemberVouchersResponse>
  adjustMemberPoints(id: string, payload: AdjustMemberPointsPayload): Promise<AdjustMemberPointsResponse>
}
