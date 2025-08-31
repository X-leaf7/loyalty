import { handleFetch } from "@/shared/lib"
import {
    FetchMemberActivitiesQuery,
    FetchMemberActivitiesResponse,
    MemberActivityService
} from "../types"

export const memberActivityService: MemberActivityService = {
    async fetchMemberActivities(query: FetchMemberActivitiesQuery): Promise<FetchMemberActivitiesResponse> {
        const params = new URLSearchParams()

        if (query.businessId) params.append("business_id", query.businessId)
        if (query.memberId) params.append("member_id", query.memberId)
        if (query.eventId) params.append("event_id", query.eventId)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())

        return await handleFetch(`/api/members/activities?${params.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        })
    }
}
