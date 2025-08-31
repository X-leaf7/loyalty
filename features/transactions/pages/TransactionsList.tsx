"use client"

import { useEffect, useMemo } from "react"
import { PageHeader, LoadingSpinner } from "@/shared/components"
import { useSearchParams, useRouter, usePathname } from "next/navigation"

import { useTransactionContext } from "../providers"
import { GetTransactionsQuery } from "../types"
import { TransactionsTable } from "../components/TransactionsTable"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/shared/components/ui/pagination"

const ITEMS_PER_PAGE = 10

export const TransactionsList = () => {
  const {
    transactions, 
    fetchTransactions,
    totalPages,
    loading
  } = useTransactionContext()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const businessId = searchParams.get("businessId") || undefined
  const memberId = searchParams.get("memberId") || undefined
  const pageParam = parseInt(searchParams.get("page") || "1", 10)

  const currentPage = Math.max(pageParam, 1)

  useEffect(() => {
    const query: GetTransactionsQuery = {
      businessId,
      memberId,
      skip: (currentPage - 1) * ITEMS_PER_PAGE,
      limit: ITEMS_PER_PAGE,
    }
    fetchTransactions(query)
  }, [fetchTransactions, businessId, memberId, currentPage])

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  const paginationRange = useMemo(() => {
    const delta = 1
    const range: (number | string)[] = []

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      range.unshift("...")
    }

    if (currentPage + delta < totalPages - 1) {
      range.push("...")
    }

    range.unshift(1)
    if (totalPages > 1) {
      range.push(totalPages)
    }

    return [...new Set(range)]
  }, [currentPage, totalPages])

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description="List of member transactions" />

      {loading ? <LoadingSpinner /> : <TransactionsTable transactions={transactions} />}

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

          {paginationRange.map((page, i) => (
            <PaginationItem key={i}>
              {page === "..." ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  href="#"
                  isActive={page === currentPage}
                  onClick={(e) => {
                    e.preventDefault()
                    handlePageChange(page as number)
                  }}
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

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
