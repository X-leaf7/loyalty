'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'
import { Search, Plus } from 'lucide-react'

import { PageHeader, LoadingSpinner } from '@/shared/components'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis
} from "@/shared/components/ui/pagination"

import { EventsTable } from '../components/EventsTable'
import { useEventsContext } from '../providers'

const ITEMS_PER_PAGE = 10

export const EventsPage = () => {
  const { events, fetchEvents, loading } = useEventsContext()

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const queryParam = searchParams.get('query') || ''
  const pageParam = parseInt(searchParams.get('page') || '1', 10)

  const [searchQuery, setSearchQuery] = useState(queryParam)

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
    fetchEvents()
  }, [fetchEvents])

  const filteredEvents = useMemo(() => {
    return events.filter(event =>
      event.event_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.event_key.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [events, searchQuery])

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE)
  const currentPage = Math.min(Math.max(pageParam, 1), totalPages || 1)
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const addEventHandler = () => {
    router.push('events/create')
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Events" description="Manage all event triggers" />
        <Button onClick={addEventHandler}>
          <Plus className="mr-2 h-4 w-4" />
          Add Event
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search events..."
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

      <EventsTable events={paginatedEvents} />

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
