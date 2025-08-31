import { handleFetch } from "@/shared/lib"
import { EventsService, GetEventsResponse } from "../types"

export const eventsService: EventsService = {
    async getEvents(business_id?: string, skip?: number, limit?: number): Promise<GetEventsResponse> {
        const params = new URLSearchParams()

        if (business_id !== undefined) params.append("busines_id", business_id.toString())
        if (skip !== undefined) params.append("skip", skip.toString())
        if (limit !== undefined) params.append("limit", limit.toString())

        return await handleFetch(`api/events?${params.toString()}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        })
    }
}
