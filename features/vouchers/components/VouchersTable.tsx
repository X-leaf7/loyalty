"use client"

import { Edit, MoreHorizontal } from "lucide-react"
import { useRouter } from "next/navigation"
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
  DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu"

import type { MemberVoucher, VoucherStatus } from "../types"

interface VouchersTableProps {
  vouchers: MemberVoucher[]
}

export const VouchersTable: React.FC<VouchersTableProps> = ({ vouchers }) => {
  const router = useRouter()
  const handleEditClick = (id: string) => {
    router.push(`vouchers/edit/${id}`)
  }

  const renderStatus = (status: VoucherStatus) => {
    let colorClass = ""

    switch (status) {
      case "active":
        colorClass = "bg-green-500"
        break
      case "used":
        colorClass = "bg-yellow-500"
        break
      case "expired":
        colorClass = "bg-red-500"
        break
      default:
        colorClass = "bg-gray-400"
    }

    return (
      <span className={`px-3 py-1 text-sm rounded-full text-white ${colorClass}`}>
        {status}
      </span>
    )
  }

  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Member</TableHead>
            <TableHead>Business</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Issued</TableHead>
            <TableHead>Expires</TableHead>
            <TableHead>Used</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vouchers.map((r) => (
            <TableRow key={r.id}>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.description || '-'}</TableCell>
              <TableCell>{r.source}</TableCell>
              <TableCell>{r.member_name ?? r.member_email}</TableCell>
              <TableCell>{r.business_name}</TableCell>
              <TableCell className="capitalize">{renderStatus(r.status)}</TableCell>
              <TableCell>{formatDateToYMD(r.created_at)}</TableCell>
              <TableCell>{formatDateToYMD(r.expiry_date)}</TableCell>
              <TableCell>{r.used_at ? formatDateToYMD(r.used_at) : 'Not used yet'}</TableCell>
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
                    <DropdownMenuItem onClick={() => handleEditClick(r.id)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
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
