import { MemberCard } from "./card"

export interface FetchCardsQuery {
    memberId?: string
    businessId?: string
    skip?: number
    limit?: number
}

export interface FetchCardsResponse {
    total_count: number
    member_cards: MemberCard[]
}

export interface MemberCardService {
    fetchMemberCards(query: FetchCardsQuery): Promise<FetchCardsResponse>
}
