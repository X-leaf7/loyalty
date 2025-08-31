"use client"

import { useEffect } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { PageHeader, LoadingSpinner } from "@/shared/components"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/shared/components/ui/pagination"

import { useVouchersContext } from "../providers"
import { GetVoucherQuery } from "../types"
import { VouchersTable } from "../components"

const ITEMS_PER_PAGE = 10

export const Vouchers = () => {
  const { vouchers, fetchVouchers, totalVouchersCount, loading } = useVouchersContext()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const businessId = searchParams.get("businessId") || undefined
  const memberId = searchParams.get("memberId") || undefined
  const rewardId = searchParams.get("rewardId") || undefined
  const pageParam = parseInt(searchParams.get("page") || "1", 10)

  useEffect(() => {
    const query: GetVoucherQuery = {
      businessId,
      memberId,
      rewardId,
      skip: (pageParam - 1) * ITEMS_PER_PAGE,
      limit: ITEMS_PER_PAGE,
    }
    fetchVouchers(query)
  }, [
    fetchVouchers,
    businessId,
    memberId,
    rewardId,
    pageParam
  ])

  const totalPages = Math.ceil(totalVouchersCount / ITEMS_PER_PAGE)
  const currentPage = Math.min(Math.max(pageParam, 1), totalPages || 1)

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Vouchers" description="List of vouchers" />

      {loading ? <LoadingSpinner /> : <VouchersTable vouchers={vouchers} />}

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
