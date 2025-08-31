// TODO: add card type
export interface MemberCard {
    id: string
    member_name: string
    business_name: string
    status: MemberCardStatus
    last4_digits: string
    created_at: string
}

export enum MemberCardStatus {
    active = "active",
    inactive = "inactive"
}
