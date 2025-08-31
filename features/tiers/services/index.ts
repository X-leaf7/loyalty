import { handleFetch } from "@/shared/lib"
import type {
    TierService,
    FetchTiersQuery,
    FetchTiersResponse
} from "../types/tier-service"

export const tierService: TierService = {
    async fetchTiers(query: FetchTiersQuery): Promise<FetchTiersResponse> {
        const params = new URLSearchParams()
        if (query.businessId) params.append("business_id", query.businessId)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())

        return await handleFetch(`/api/tiers?${params.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        })
    }
}
