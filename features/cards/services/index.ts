import { handleFetch } from "@/shared/lib"
import {
    MemberCardService,
    FetchCardsQuery,
    FetchCardsResponse
} from "../types"

export const memberCardsService: MemberCardService = {
    async fetchMemberCards(query: FetchCardsQuery): Promise<FetchCardsResponse> {
        const params = new URLSearchParams()
        if (query.businessId) params.append("business_id", query.businessId)
        if (query.memberId) params.append("member_id", query.memberId)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())

            return await handleFetch(`/api/members/cards?${params.toString()}`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            })
    },
}
