'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'
import { Plus, Search } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { PageHeader, LoadingSpinner } from '@/shared/components'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@/shared/components/ui/pagination'

import { useMembersContext } from '../providers'
import { MembersTable } from '../members-table'

const ITEMS_PER_PAGE = 10

export function MembersPage() {
  const { members = [], loading, fetchMembers, totalMemberCount = 0 } = useMembersContext()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const queryParam = searchParams.get('query') || ''
  const pageParam = parseInt(searchParams.get('page') || '1', 10)
  const [searchQuery, setSearchQuery] = useState(queryParam)

  const currentPage = pageParam
  const totalPages = Math.ceil(totalMemberCount / ITEMS_PER_PAGE)

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams)
    if (term) {
      params.set('query', term)
    } else {
      params.delete('query')
    }
    params.set('page', '1')
    router.replace(`${pathname}?${params.toString()}`)
  }, 300)

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  useEffect(() => {
    const skip = (pageParam - 1) * ITEMS_PER_PAGE
    const query = {
      query: queryParam,
      skip,
      limit: ITEMS_PER_PAGE
    }
    fetchMembers(query)
  }, [fetchMembers, queryParam, pageParam])

  const addMemberHandler = () => {
    router.push('members/create')
  }

  const paginatedMembers = useMemo(() => members || [], [members])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Members" description="Manage your loyalty program members" />
        <Button onClick={addMemberHandler}>
          <Plus className="mr-2 h-4 w-4" />
          Add Member
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search members..."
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

      <MembersTable members={paginatedMembers} />

      <Pagination className="pt-4">
        <PaginationContent>
          {/* Previous Button */}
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

          {/* Page Numbers with Ellipsis */}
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

          {/* Next Button */}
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
