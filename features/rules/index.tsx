"use client"

import { Plus } from "lucide-react"
import { useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/shared/components/ui/button"
import { PageHeader, LoadingSpinner } from "@/shared/components"

import { RulesTable } from "./rules-table"
import { useRulesContext } from "./providers/rules-context"
import { FetchRulesQuery } from "./types"

export function RulesPage() {
  const router = useRouter()
  const { rules, loading, fetchRules } = useRulesContext()

  const fetchData = useCallback(async () => {
    const query: FetchRulesQuery = {

    }
    fetchRules(query)
  }, [])

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  const handleClick = () => {
    router.push('rules/create')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Rules" description="Configure how members earn points" />
        <Button onClick={handleClick}>
          <Plus className="mr-2 h-4 w-4" />
          Create Rule
        </Button>
      </div>

      <RulesTable rules={rules} fetchData={fetchData} />
    </div>
  )
}
