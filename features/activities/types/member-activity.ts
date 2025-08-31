export interface MemberActivity {
    id: string
    member_name: string
    business_name: string
    event_name: string
    event_description: string
    member_activity_metadata: Record<string, any> | null
    status: MemberActivityStatus
    created_at: string
}

export enum MemberActivityStatus {
    pending = "pending",
    processed = "processed"
}
