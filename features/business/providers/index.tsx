"use client"

import React, { createContext, useCallback, useContext, useState } from "react"
import { Business, BusinessStatus } from "../types"
import { businessService } from "../service"

interface BusinessContextType {
    businesses: Business[]
    totalBusinessCount: number
    loading: boolean
    fetchBusinesses: (query?: string, skip?: number, limit?: number) => Promise<void>
    updateBusinessStatus: (id: string, status: BusinessStatus) => Promise<void>
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined)

export const BusinessProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [businesses, setBusinesses] = useState<Business[]>([])
    const [totalBusinessCount, setTotalBusinessCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchBusinesses = useCallback(async (query?: string, skip?: number, limit?: number) => {
        setLoading(true)
        try {
            const res = await businessService.getBusinesses(query, skip, limit)

            setBusinesses(res.businesses)
            setTotalBusinessCount(res.total_count)
        } catch (error) {
            console.error("Failed to fetch businesses: ", error)
        } finally {
            setLoading(false)
        }
    }, [businessService])

    const updateBusinessStatus = useCallback(async (id: string, status: BusinessStatus) => {
        try {
            const formData = new FormData()
            formData.append('status', status)
            const updated = await businessService.editBusiness(id, formData)
            setBusinesses((prev) =>
                prev.map((biz) => (biz.id === id ? { ...biz, status: updated.status } : biz))
            )
        } catch (error) {
            console.error("Failed to update business status:", error)
            throw error
        }
    }, [])

    return (
        <BusinessContext.Provider
            value={{
                businesses,
                totalBusinessCount,
                loading,
                fetchBusinesses,
                updateBusinessStatus
            }}
        >
            {children}
        </BusinessContext.Provider>
    )
}

export const useBusinessContext = () => {
    const context = useContext(BusinessContext)
    if (context === undefined) {
        throw new Error("useBusinessContext must be used within a BusinessProvider")
    }

    return context
}
