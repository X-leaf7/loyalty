import { handleFetch } from "@/shared/lib"
import {
    StaffService,
    FetchStaffsQuery,
    FetchStaffsResponse
} from "../types"

export const staffService: StaffService = {
    async fetchStaffs(query: FetchStaffsQuery): Promise<FetchStaffsResponse> {
        const params = new URLSearchParams()
        if (query.query) params.append("query", query.query)
        if (query.skip) params.append("skip", query.skip.toString())
        if (query.limit) params.append("limit", query.limit.toString())
        
        params.append("role", "business_admin")

        return await handleFetch(`/api/users?${params.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        })
    }
}
