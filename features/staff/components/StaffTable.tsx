"use effect"

import { MoreHorizontal, Edit, Eye, Mail, Phone } from "lucide-react"
import { useRouter } from "next/navigation"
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
import { formatDateToYMD } from "@/shared/utils"
import { BusinessStaff } from "../types"

interface StaffTableProps {
  staffs: BusinessStaff[]
}

const StaffTable = ({ staffs }: StaffTableProps) => {
    const router = useRouter()

    const handleEditClick = (id: string) => {
      router.push(`/members/edit/${id}`)
    }

    const handleDetailClick = (id: string) => {
      router.push(`/members/${id}`)
    }

    const renderStatusPill = (name: string) => {
        const colorClass = "bg-purple-400 text-white"
    
        return (
          <span
            className={`px-3 py-1 text-sm font-medium rounded-full ${colorClass}`}
          >
            {name.toLowerCase()}
          </span>
        )
      }

    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Business</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Hire Date</TableHead>
              <TableHead>Last Login</TableHead>
              <TableHead className="w-[80px]">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {staffs.map((staff) => (
              <TableRow key={staff.id}>
                <TableCell className="font-medium">{staff.full_name ?? 'No name'}</TableCell>
                <TableCell>{renderStatusPill(staff.role ?? "manager")}</TableCell>
                <TableCell>{staff.business_name}</TableCell>
                <TableCell>{renderStatusPill("active")}</TableCell>
                <TableCell className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{staff.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{staff.phone ?? "no phone yet"}</span>
                  </div>
                </TableCell>
                <TableCell>{formatDateToYMD(staff.created_at)}</TableCell>
                <TableCell>{formatDateToYMD(staff.last_login)}</TableCell>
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
                      <DropdownMenuItem onClick={() => handleEditClick(staff.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDetailClick(staff.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        Detail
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

export default StaffTable
