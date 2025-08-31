"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { FetchMemberActivitiesQuery, MemberActivity } from "../types"
import { memberActivityService } from "../services"

interface MemberActivityContextType {
    memberActivities: MemberActivity[]
    totalMemberActivitiesCount: number
    loading: boolean
    fetchMemberActivities: (query: FetchMemberActivitiesQuery) => Promise<void>
}

const MemberAcitivityContext = createContext<MemberActivityContextType | undefined>(undefined)

export const MemberActivityProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [memberActivities, setMemberActivities] = useState<MemberActivity[]>([])
    const [totalMemberActivitiesCount, setTotalMemberActivitiesCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchMemberActivities = useCallback(async (query: FetchMemberActivitiesQuery) => {
        setLoading(true)

        try {
            const data = await memberActivityService.fetchMemberActivities(query)
            setMemberActivities(data.member_activities)
            setTotalMemberActivitiesCount(data.total_count)
        } catch (error) {
            console.error("Failed to fetch member activities: ", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <MemberAcitivityContext.Provider
            value={{
                memberActivities,
                totalMemberActivitiesCount,
                loading,
                fetchMemberActivities
            }}
        >
            {children}
        </MemberAcitivityContext.Provider>
    )
}

export const useMemberActivityContext = () => {
    const context = useContext(MemberAcitivityContext)
    if (context === undefined) {
        throw new Error("useMemberActivityContext must be used within a MemberActivityProvider")
    }

    return context
}
