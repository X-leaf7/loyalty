"use effect"

import { MoreHorizontal, Edit, Eye } from "lucide-react"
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
import { Member, UserStatus } from "./types"

interface MembersTableProps {
  members: Member[]
}

export function MembersTable({ members }: MembersTableProps) {
  const router = useRouter()

  const handleEditClick = (id: string) => {
    router.push(`/members/edit/${id}`)
  }

  const handleDetailClick = (id: string) => {
    router.push(`/members/${id}`)
  }

  const getTierStyle = (name: string) => {
    switch (name) {
      case 'Bronze':
        return 'bg-amber-200 text-amber-800';
      case 'Silver':
        return 'bg-gray-200 text-gray-800';
      case 'Gold':
        return 'bg-yellow-200 text-yellow-800';
      case 'Platinum':
        return 'bg-blue-200 text-blue-800';
      default:
        return 'bg-muted text-muted-foreground border';
    }
  }

  const renderStatusPill = (status: UserStatus) => {
    const isActive = status === UserStatus.active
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
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            {/* <TableHead>Phone</TableHead> */}
            <TableHead>Business</TableHead>
            <TableHead>Tier</TableHead>
            <TableHead>Points</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Join Date</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.id}>
              <TableCell className="font-medium">{member.full_name ?? 'No name'}</TableCell>
              <TableCell>{member.email}</TableCell>
              {/* <TableCell>{member.phone || "-"}</TableCell> */}
              <TableCell>{member.business_name}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded-lg text-sm font-medium ${getTierStyle(member.tier_name ?? '-')}`}>
                  {member.tier_name ?? '-'}
                </span>
              </TableCell>
              <TableCell>{member.points_balance ?? '0'}</TableCell>
              <TableCell>{renderStatusPill(UserStatus.active)}</TableCell>
              <TableCell>{formatDateToYMD(member.created_at)}</TableCell>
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
                    <DropdownMenuItem onClick={() => handleEditClick(member.id)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDetailClick(member.id)}>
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
