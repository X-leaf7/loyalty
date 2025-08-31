"use client"

import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react"
import { formatDateToYMD } from "@/shared/utils"
import { Button } from "@/shared/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu"

import { Event } from "../types"

interface EventsTableProps {
  events: Event[]
}

export function EventsTable({ events }: EventsTableProps) {
  const handleEditClick = (id: string) => {

  }

  const handleDetailClick = (id: string) => {

  }

  const handleDeleteClick = (id: string) => {

  }


  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Event Name</TableHead>
            <TableHead>Business</TableHead>
            <TableHead>Key</TableHead>
            <TableHead>Description</TableHead>
            {/* <TableHead>Fields</TableHead> */}
            <TableHead>Created At</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event.id}>
              <TableCell className="font-medium">{event.event_name}</TableCell>
              <TableCell className="font-medium">{event.business_name}</TableCell>
              <TableCell>{event.event_key}</TableCell>
              <TableCell>{event.description}</TableCell>
              {/* <TableCell>
                {Array.isArray(event.event_metadata?.fields) ? (
                  event.event_metadata.fields.map((field) => (
                    <div key={field.field_name}>
                      <strong>{field.field_name}</strong> ({field.field_type}) {field.is_custom && "[Custom]"}
                    </div>
                  ))
                ) : (
                  <span className="text-muted-foreground">No fields</span>
                )}
              </TableCell> */}
              <TableCell>{formatDateToYMD(event.created_at)}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleEditClick(event.id)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDetailClick(event.id)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Detail
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDeleteClick(event.id)}
                      className="text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
