import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/shared/components/ui/table'
import { formatDateToYMD, renderJson } from '@/shared/utils'
import { MemberActivity, MemberActivityStatus } from '../types'

interface Props {
    activities: MemberActivity[]
}

export const MemberActivityTable = ({ activities }: Props) => {
    const renderStatus = (status: MemberActivityStatus) => {
        const color = status === 'processed' ? 'bg-green-500' : 'bg-gray-400'
        return (
            <span className={`px-3 py-1 text-sm rounded-full text-white ${color}`}>
                {status}
            </span>
        )
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Business</TableHead>
                        <TableHead>Event</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {activities.map((activity, index) => (
                        <TableRow key={index}>
                            <TableCell>{activity.member_name}</TableCell>
                            <TableCell>{activity.business_name}</TableCell>
                            <TableCell>{activity.event_name}</TableCell>
                            <TableCell>{activity.event_description}</TableCell>
                            <TableCell>{renderJson(activity.member_activity_metadata) || '-'}</TableCell>
                            <TableCell>{renderStatus(activity.status)}</TableCell>
                            <TableCell>{formatDateToYMD(activity.created_at)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
