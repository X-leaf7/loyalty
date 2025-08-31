import React, { createContext, useCallback, useContext, useState } from "react"
import { Event } from "../types"
import { eventsService } from "../services"

interface EventContextType {
    events: Event[]
    totalEventsCount: number
    fetchEvents: (
        business_id?: string,
        skip?: number,
        limit?: number
    ) => Promise<void>
    loading: boolean
}

const EventContext = createContext<EventContextType | undefined>(undefined)

export const EventProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [events, setEvents] = useState<Event[]>([])
    const [totalEventsCount, setTotalEventsCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchEvents = useCallback(async (
        business_id?: string,
        skip?: number,
        limit?: number
    ) => {
        setLoading(true)
        try {
            const data = await eventsService.getEvents(business_id, skip, limit)
            setEvents(data.events)
            setTotalEventsCount(data.total_count)
        } catch (error) {
            console.error("Failed to fetch events: ", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <EventContext.Provider
            value={{
                events,
                totalEventsCount,
                fetchEvents,
                loading
            }}
        >
            {children}
        </EventContext.Provider>
    )
}

export const useEventsContext = () => {
    const context = useContext(EventContext)
    if (context === undefined) {
        throw new Error("useEventsContext must be used within a EventsProvider")
    }

    return context
}
