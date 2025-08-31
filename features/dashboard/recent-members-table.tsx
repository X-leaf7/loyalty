import type { Member } from "@/shared/types/member"
import { StatusBadge } from "@/shared/components/status-badge"
import { formatDateToYMD } from "@/shared/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/ui/table"

interface RecentMembersTableProps {
  members: Member[]
}

export function RecentMembersTable({ members }: RecentMembersTableProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Recent Members</h2>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Points</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Join Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.id}>
                <TableCell className="font-medium">{member.full_name ?? 'No Name'}</TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell>{member.points_balance ?? '0'}</TableCell>
                <TableCell>
                  <StatusBadge status={member.status} />
                </TableCell>
                <TableCell>{formatDateToYMD(member.created_at)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
