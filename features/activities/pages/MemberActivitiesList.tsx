'use client'

import React, { useEffect, useState } from 'react'
import { useDebouncedCallback } from 'use-debounce'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Plus, Search } from 'lucide-react'

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@/shared/components/ui/pagination'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { LoadingSpinner, PageHeader } from '@/shared/components'
import { useMemberActivityContext } from '../providers'
import { MemberActivityTable } from '../components'
import { FetchMemberActivitiesQuery } from '../types'

const ITEMS_PER_PAGE = 10

export const MemberActivitiesListPage = () => {
  const {
    memberActivities,
    fetchMemberActivities,
    loading,
    totalMemberActivitiesCount,
  } = useMemberActivityContext()

  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const queryParam = searchParams.get('query') || ''
  const currentPage = parseInt(searchParams.get('page') || '1', 10)
  const [searchQuery, setSearchQuery] = useState(queryParam)

  const totalPages = Math.ceil(totalMemberActivitiesCount / ITEMS_PER_PAGE)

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
    const skip = (currentPage - 1) * ITEMS_PER_PAGE
    const query: FetchMemberActivitiesQuery = {
        skip: skip,
        limit: ITEMS_PER_PAGE
    }
    fetchMemberActivities(query)
  }, [fetchMemberActivities, queryParam, currentPage])

  if (loading) return <LoadingSpinner />

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <PageHeader title='Member Activities' description='Manage member activities' />
        {/* <Button disabled>
          <Plus className="mr-2 h-4 w-4" />
          Add Activity
        </Button> */}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search activities..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value
              setSearchQuery(val)
              handleSearch(val)
            }}
          />
        </div>
      </div>

      <MemberActivityTable activities={memberActivities} />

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
