"use client"

import { useEffect, useState, useMemo } from "react"
import { Plus } from "lucide-react"
import { useDebouncedCallback } from "use-debounce"
import { useRouter, useSearchParams, usePathname } from "next/navigation"

import { PageHeader, LoadingSpinner } from "@/shared/components"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/shared/components/ui/pagination"

import { RewardsTable } from "../components/RewardsTable"
import { useRewardsContext } from "../providers"

const ITEMS_PER_PAGE = 10

export function RewardsPage() {
  const { rewards, loading, fetchRewards, updateRewardStatus } = useRewardsContext()
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const queryParam = searchParams.get("query") || ""
  const pageParam = parseInt(searchParams.get("page") || "1", 10)
  const [searchQuery, setSearchQuery] = useState(queryParam)

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams)
    if (term) {
      params.set("query", term)
    } else {
      params.delete("query")
    }
    params.set("page", "1")
    router.replace(`${pathname}?${params.toString()}`)
  }, 300)

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  useEffect(() => {
    fetchRewards()
  }, [fetchRewards])

  const filteredRewards = useMemo(() => {
    return rewards.filter((reward) =>
      reward.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (reward.description || "").toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [rewards, searchQuery])

  const totalPages = Math.ceil(filteredRewards.length / ITEMS_PER_PAGE)
  const currentPage = Math.min(Math.max(pageParam, 1), totalPages || 1)
  const paginatedRewards = filteredRewards.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleAddClick = () => {
    router.push("rewards/create")
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Rewards" description="Manage rewards that members can redeem" />
        <Button onClick={handleAddClick}>
          <Plus className="mr-2 h-4 w-4" />
          Add Reward
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            type="search"
            placeholder="Search rewards..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => {
              const newValue = e.target.value
              setSearchQuery(newValue)
              handleSearch(newValue)
            }}
          />
        </div>
      </div>

      <RewardsTable rewards={paginatedRewards} updateRewardStatus={updateRewardStatus} />

      <Pagination className="pt-4">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault()
                if (currentPage > 1) handlePageChange(currentPage - 1)
              }}
              className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            if (
              totalPages > 5 &&
              (page === 2 && currentPage > 4 || page === totalPages - 1 && currentPage < totalPages - 3)
            ) {
              return (
                <PaginationItem key={`ellipsis-${page}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              )
            }

            if (
              page === 1 ||
              page === totalPages ||
              (page >= currentPage - 1 && page <= currentPage + 1)
            ) {
              return (
                <PaginationItem key={page}>
                  <PaginationLink
                    href="#"
                    isActive={page === currentPage}
                    onClick={(e) => {
                      e.preventDefault()
                      handlePageChange(page)
                    }}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              )
            }

            return null
          })}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault()
                if (currentPage < totalPages) handlePageChange(currentPage + 1)
              }}
              className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
