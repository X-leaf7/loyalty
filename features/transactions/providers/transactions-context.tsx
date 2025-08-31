"use client"

import React, {
    createContext,
    useCallback,
    useContext,
    useState
} from "react"

import { transactionService } from "../services"
import { GetTransactionsQuery, MemberTransaction } from "../types"

interface TransactionContextType {
    transactions: MemberTransaction[]
    totalTransactionCount: number | undefined
    fetchTransactions: (query: GetTransactionsQuery) => Promise<void>
    totalPages: number
    loading: boolean
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined)

export const TransactionProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [transactions, setTransactions] = useState<MemberTransaction[]>([])
    const [totalTransactionCount, setTotalTransactionCount] = useState<number>()
    const [totalPages, setTotalPages] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchTransactions = useCallback(async (query: GetTransactionsQuery) => {
        setLoading(true)
        try {
            const data = await transactionService.getTransactions(query)
            setTransactions(data.transactions)
            setTotalTransactionCount(data.total_count)

            setTotalPages(Math.ceil(data.total_count / 10))
        } catch (error) {
            console.error("Failed to fetch transactions: ", error)
        } finally {
            setLoading(false)
        }
    }, [])

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                totalTransactionCount,
                totalPages,
                fetchTransactions,
                loading
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransactionContext = () => {
    const context = useContext(TransactionContext)
    if (context === undefined) {
        throw new Error("useTransactionContext must be used within a TransactionProvider")
    }

    return context
}
