"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { BusinessStaff, FetchStaffsQuery } from "../types"
import { staffService } from "../services/staff-service"

interface StaffContextType {
    staffs: BusinessStaff[]
    totalStaffCount: number
    fetchStaffs: (query: FetchStaffsQuery) => Promise<void>
    loading: boolean
}

const StaffContext = createContext<StaffContextType | undefined>(undefined)

export const StaffProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [staffs, setStaffs] = useState<BusinessStaff[]>([])
    const [totalStaffCount, setTotalStaffCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchStaffs = useCallback(async (query: FetchStaffsQuery) => {
      setLoading(true)
      try {
        const data = await staffService.fetchStaffs(query)

        setStaffs(data.users)
        setTotalStaffCount(data.total_count)
      } catch (error) {
        console.error("Failed to fetch staffs: ", error)
      } finally {
        setLoading(false)
      }
    }, [])

    return (
        <StaffContext.Provider
            value={{
                staffs,
                loading,
                totalStaffCount,
                fetchStaffs
            }}
        >
            { children }
        </StaffContext.Provider>
    )
}

export const useStaffContext = () => {
    const context = useContext(StaffContext)
    if (context === undefined) {
        throw new Error("useStaffContext must be used within a StaffProvider")
    }

    return context
}
