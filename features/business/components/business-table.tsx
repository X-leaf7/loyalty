"use client"

import { MoreHorizontal, Edit, Trash } from "lucide-react"
import { toast } from "sonner"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

import { Button } from "@/shared/components/ui/button"
import { ConfirmDialog } from "@/shared/components/confirm-dialog"
import { formatDateToYMD } from "@/shared/utils"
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

import { Business, BusinessStatus } from "../types"
import { BACKEND_HOST_URL } from "@/shared/constants"

interface BusinessesTableProps {
  businesses: Business[]
  updateBusinessStatus: (id: string, status: BusinessStatus) => Promise<void>
}

export const BusinessesTable: React.FC<BusinessesTableProps> = (
  { businesses, updateBusinessStatus }
) => {
  const router = useRouter()

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null)
  const [pendingStatus, setPendingStatus] = useState<BusinessStatus | null>(null)

  // const handleToggleClick = (biz: Business, nextStatus: BusinessStatus) => {
  //   setSelectedBusiness(biz)
  //   setPendingStatus(nextStatus)
  //   setConfirmOpen(true)
  // }

  const handleDeleteClick = (biz: Business) => {
    if (biz.status === BusinessStatus.suspended) {
      toast.error('This business has already been deleted!')
      return
    } else {
      setSelectedBusiness(biz)
      setPendingStatus(BusinessStatus.suspended)
      setConfirmOpen(true)
    }
  }

  const handleEditClick = (id: string) => {
    router.push(`business/update/${id}`)
  }

  const handleConfirmDelete = async () => {
    if (!selectedBusiness || !pendingStatus) return
    try {
      await updateBusinessStatus(selectedBusiness.id, pendingStatus)
      toast.success(
        `Business "${selectedBusiness.name}" has been ${pendingStatus === BusinessStatus.Active ? 'enabled' : 'disabled'}.`
      )
    } catch (err) {
      toast.error(`Failed to update status for "${selectedBusiness.name}".`)
    } finally {
      setConfirmOpen(false)
      setSelectedBusiness(null)
      setPendingStatus(null)
    }
  }

  const renderStatusPill = (status: BusinessStatus) => {
    const isActive = status === BusinessStatus.Active
    const colorClass = isActive ? "bg-purple-400 text-white" : "bg-gray-300 text-gray-700"

    return (
      <span
        className={`px-3 py-1 text-sm font-medium rounded-full ${colorClass}`}
      >
        {status.toLowerCase()}
      </span>
    )
  }

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Firebase</TableHead>
              <TableHead>Logo</TableHead>
              <TableHead>Total Members</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {businesses.map((biz) => (
              <TableRow key={biz.id}>
                <TableCell className="font-medium">{biz.name}</TableCell>
                <TableCell className="font-medium">{biz.firebase_tenant_id}</TableCell>
                <TableCell>
                  <Image
                    src={biz.logo_url?.startsWith("/") ? BACKEND_HOST_URL + biz.logo_url : "/business-placeholder.png"}
                    alt={biz.name + " logo"}
                    width={40}
                    height={40}
                    className="object-contain rounded"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/business-placeholder.png"
                    }}
                  />
                </TableCell>
                <TableCell>{100}</TableCell>
                <TableCell>{renderStatusPill(biz.status)}</TableCell>
                {/* <TableCell>
                  <Switch
                    checked={biz.status === BusinessStatus.Active}
                    onCheckedChange={(checked) =>
                      handleToggleClick(
                        biz,
                        checked ? BusinessStatus.Active : BusinessStatus.suspended
                      )
                    }
                  />
                </TableCell> */}
                <TableCell>{formatDateToYMD(biz.created_at)}</TableCell>
                <TableCell>{formatDateToYMD(biz.updated_at)}</TableCell>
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
                      <DropdownMenuItem onClick={() => handleEditClick(biz.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteClick(biz)}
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

      <ConfirmDialog
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title={`${pendingStatus === BusinessStatus.suspended ? 'Disable' : 'Enable'} Business`}
        description={`Do you really want to ${pendingStatus === BusinessStatus.suspended ? 'disable' : 'enable'} "${selectedBusiness?.name}"?`}
      />
    </>
  )
}