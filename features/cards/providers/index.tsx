import { createContext, useCallback, useContext, useState } from "react";
import { FetchCardsQuery, MemberCard } from "../types";
import { memberCardsService } from "../services";

export interface MemberCardsContextType {
    memberCards: MemberCard[]
    totalMemberCardsCount: number
    fetchMemberCards: (query: FetchCardsQuery) => Promise<void>
    loading: boolean
}

const MemberCardsContext = createContext<MemberCardsContextType | undefined>(undefined)

export const MemberCardsProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [memberCards, setMemberCards] = useState<MemberCard[]>([])
    const [totalMemberCardsCount, setTotalMemberCardsCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchMemberCards = useCallback(async (query: FetchCardsQuery) => {
        setLoading(true)

        try {
            const res = await memberCardsService.fetchMemberCards(query)

            setMemberCards(res.member_cards)
            setTotalMemberCardsCount(res.total_count)
        } catch (error) {
            console.error('Failed to fetch member cards: ', error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <MemberCardsContext.Provider
            value={{
                memberCards,
                totalMemberCardsCount,
                fetchMemberCards,
                loading
            }}
        >
            {children}
        </MemberCardsContext.Provider>
    )
}

export const useMemberCardsContext = () => {
    const context = useContext(MemberCardsContext)

    if (context === undefined) {
        throw new Error("useMemberCardContext must be used within MemberCardsProvider")
    }

    return context
}
