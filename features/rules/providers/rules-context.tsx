"use client"

import React, { createContext, useCallback, useContext, useState } from "react"
import { FetchRulesQuery, Rule } from "../types"
import { rulesService } from "../services"

interface RulesContextType {
    rules: Rule[]
    totalRulesCount: number
    loading: boolean
    fetchRules: (query: FetchRulesQuery) => Promise<void>
    updateRuleStatus: (id: string, status: boolean) => Promise<void>
}

const RulesContext = createContext<RulesContextType | undefined>(undefined)

export const RulesProvider = (
    { children }: { children: React.ReactNode }
) => {
    const [rules, setRules] = useState<Rule[]>([])
    const [totalRulesCount, setTotalRulesCount] = useState<number>(0)
    const [loading, setLoading] = useState<boolean>(false)

    const fetchRules = useCallback(async (query: FetchRulesQuery) => {
        setLoading(true)

        try {
            const data = await rulesService.getRules(query)
            setRules(data.rules)
            setTotalRulesCount(data.total_count)
        } catch (error) {
            console.error("Failed to fetch rules: ", error)
        } finally {
            setLoading(false)
        }
    }, [])

    const updateRuleStatus = useCallback(async (id: string, status: boolean) => {
        try {
          await rulesService.updateRuleStatus(id, status)
          setRules((prevRules) => prevRules.map((rule) => (rule.id === id ? { ...rule, status } : rule)))
        } catch (error) {
          console.error("Failed to update rule status:", error)
        }
      }, [])

    return (
        <RulesContext.Provider
            value={{
                rules,
                totalRulesCount,
                loading,
                fetchRules,
                updateRuleStatus
            }}
        >
            {children}
        </RulesContext.Provider>
    )
}

export const useRulesContext = () => {
    const context = useContext(RulesContext)
    if (context === undefined) {
        throw new Error("useRulesContext must be used within a RulesProvider")
    }

    return context
}