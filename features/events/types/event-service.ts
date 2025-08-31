import { Event } from "./event"

export interface GetEventsResponse {
    total_count: number
    events: Event[]
}

export interface EventsService {
    getEvents(business_id?: string, skip?: number, limit?: number): Promise<GetEventsResponse>
}
