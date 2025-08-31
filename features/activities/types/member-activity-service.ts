import { MemberActivity } from "./member-activity"

export interface FetchMemberActivitiesQuery {
    memberId?: string
    businessId?: string
    eventId?: string
    skip?: number
    limit?: number
}

export interface FetchMemberActivitiesResponse {
    total_count: number
    member_activities: MemberActivity[]
}

export interface MemberActivityService {
    fetchMemberActivities(query: FetchMemberActivitiesQuery): Promise<FetchMemberActivitiesResponse>
}
