import { createContext, useCallback, useContext, useState } from "react";
import { Tier } from "../types";
import { tierService } from "../services";
import { FetchTiersQuery } from "../types/tier-service";

interface TierContextType {
    tiers: Tier[]
    totalTiersCount: number
    fetchTiers: (query: FetchTiersQuery) => Promise<void>
    loading: boolean
}

const TierContext = createContext<TierContextType | undefined>(undefined)

export const TierProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [tiers, setTiers] = useState<Tier[]>([])
    const [totalTiersCount, setTotalTiersCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchTiers = useCallback(async (query: FetchTiersQuery) => {
        setLoading(true)

        try {
            const res = await tierService.fetchTiers(query)
            setTotalTiersCount(res.total_count)
            setTiers(res.tiers)
        } catch (error) {
            console.error("Failed to fetch tiers: ", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <TierContext.Provider
            value={{
                tiers,
                loading,
                totalTiersCount,
                fetchTiers
            }}
        >
            { children }
        </TierContext.Provider>
    )
}

export const useTiersContext = () => {
    const context = useContext(TierContext)
    if (context === undefined) {
        throw new Error("useTiersContext must be used within a TierProvider")
    }

    return context
}
