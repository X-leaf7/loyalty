"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { GetMembersQuery, Member } from "../types"
import { memberService } from "../services"

interface MemberContextType {
    members: Member[]
    totalMemberCount: number
    fetchMembers: (query: GetMembersQuery) => Promise<void>
    loading: boolean
}

const MemberContext = createContext<MemberContextType | undefined>(undefined)

export const MemberProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [members, setMembers] = useState<Member[]>([])
    const [totalMemberCount, setTotalMemberCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchMembers = useCallback(async (query: GetMembersQuery) => {
        setLoading(true)
        try {
            const data = await memberService.getMembers(query)
            setMembers(data.members)
            setTotalMemberCount(data.total_count)
        } catch (error) {
            console.error("Failed to fetch members:", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <MemberContext.Provider
            value={{
                members,
                loading,
                totalMemberCount,
                fetchMembers
            }}
        >
            {children}
        </MemberContext.Provider>
    )
}

export const useMembersContext = () => {
    const context = useContext(MemberContext)
    if (context === undefined) {
        throw new Error("useMemberContext must be used within a MemberProvider")
    }
    return context
}
