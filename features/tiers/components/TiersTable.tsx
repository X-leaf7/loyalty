import { MoreHorizontal, Edit, Eye, Trash } from "lucide-react"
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
import { Tier } from "../types"
import { formatDateToYMD } from "@/shared/utils"

interface TiersTableProps {
    tiers: Tier[]
}

export const TiersTable = ({ tiers }: TiersTableProps) => {
    const router = useRouter()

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

    const handleEditClick = (id: string) => {
        // router.push(`/tiers/edit/${id}`)
    }

    const handleDetailClick = (id: string) => {
        // router.push(`/tiers/${id}`)
    }

    const handleDeleteClick = (id: string) => {

    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Business</TableHead>
                        <TableHead>Points Required</TableHead>
                        <TableHead>Benefits</TableHead>
                        <TableHead>Created</TableHead>
                        {/* <TableHead>Updated</TableHead> */}
                        <TableHead className="w-[80px]">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tiers.map((tier) => (
                        <TableRow key={tier.id}>
                            <TableCell>
                                <span className={`px-2 py-1 rounded-lg text-sm font-medium ${getTierStyle(tier.name)}`}>
                                    {tier.name}
                                </span>
                            </TableCell>
                            {/* <TableCell>{tier.description || "—"}</TableCell> */}
                            <TableCell>{tier.business_name || "—"}</TableCell>
                            {/* <TableCell>{`${tier.min_points} - ${tier.max_points}`}</TableCell> */}
                            <TableCell>{`${tier.min_points}`}</TableCell>
                            <TableCell>{tier.benefits}</TableCell>
                            <TableCell>{formatDateToYMD(tier.created_at)}</TableCell>
                            {/* <TableCell>{formatDateToYMD(tier.updated_at)}</TableCell> */}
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
                                        <DropdownMenuItem onClick={() => handleEditClick(tier.id)}>
                                            <Edit className="mr-2 h-4 w-4" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleDetailClick(tier.id)}>
                                            <Eye className="mr-2 h-4 w-4" />
                                            Detail
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={() => handleDeleteClick(tier.id)}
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
