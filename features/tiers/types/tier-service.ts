import { Tier } from "./tier"

export interface FetchTiersQuery {
    businessId?: string
    skip?: number
    limit?: number
}

export interface FetchTiersResponse {
    tiers: Tier[]
    total_count: number
}

export interface TierService {
    fetchTiers(query: FetchTiersQuery): Promise<FetchTiersResponse>
}
