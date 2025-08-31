"use client"

import { useEffect } from "react"
import {
  usePathname,
  useRouter,
  useSearchParams
} from "next/navigation"

import {
  PageHeader,
  LoadingSpinner
} from "@/shared/components"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/shared/components/ui/pagination"

import { CardsTable } from "../components"
import { useMemberCardsContext } from "../providers"

const ITEMS_PER_PAGE = 10

export const CardsPage = () => {
  const {
    memberCards,
    fetchMemberCards,
    totalMemberCardsCount,
    loading
  } = useMemberCardsContext()

  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const currentPage = parseInt(searchParams.get("page") || "1", 10)
  const totalPages = Math.ceil(totalMemberCardsCount / ITEMS_PER_PAGE)

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  useEffect(() => {
    const skip = (currentPage - 1) * ITEMS_PER_PAGE
    fetchMemberCards({
      skip,
      limit: ITEMS_PER_PAGE
    })
  }, [fetchMemberCards, currentPage])

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Cards"
        description="Manage all issued member cards"
      />

      <CardsTable cards={memberCards} />

      <Pagination className="pt-4">
        <PaginationContent>
          {/* Previous */}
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

          {/* Pages */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const showEllipsis =
              totalPages > 5 &&
              ((page === 2 && currentPage > 4) ||
                (page === totalPages - 1 && currentPage < totalPages - 3))

            if (showEllipsis) {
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

          {/* Next */}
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
