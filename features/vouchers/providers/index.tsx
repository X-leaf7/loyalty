"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { GetVoucherQuery, MemberVoucher } from "../types"
import { voucherService } from "../services"

interface VouchersContextType {
    vouchers: MemberVoucher[]
    totalVouchersCount: number
    loading: boolean
    fetchVouchers: (query: GetVoucherQuery) => Promise<void>
}

const VouchersContext = createContext<VouchersContextType | undefined>(undefined)

export const VouchersProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [vouchers, setVouchers] = useState<MemberVoucher[]>([])
    const [totalVouchersCount, setTotalVouchersCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchVouchers = useCallback(async (query: GetVoucherQuery) => {
        setLoading(true)

        try {
            const res = await voucherService.getVouchers(query)

            setVouchers(res.vouchers)
            setTotalVouchersCount(res.total_count)
        } catch (error) {
            console.error("Failed to fetch vouchers: ", error)
        } finally {
            setLoading(false)
        }
    }, [voucherService])

    return (
        <VouchersContext.Provider
            value={{
                vouchers,
                totalVouchersCount,
                loading,
                fetchVouchers,
            }}
        >
            {children}
        </VouchersContext.Provider>
    )
}

export const useVouchersContext = () => {
    const context = useContext(VouchersContext)
    if (context === undefined) {
        throw new Error("useVouchersContext must be used within a Vouchers Provider")
    }

    return context
}
