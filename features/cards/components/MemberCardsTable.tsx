"use client"

import { Eye, MoreHorizontal } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/shared/components/ui/button"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/shared/components/ui/table"
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu"
import { formatDateToYMD } from "@/shared/utils"
import { MemberCard, MemberCardStatus } from "../types"

interface CardsTableProps {
    cards: MemberCard[]
}

export const CardsTable = ({ cards }: CardsTableProps) => {
    const router = useRouter()

    const handleDetailClick = (id: string) => {
        // router.push(`/cards/${id}`)
    }

    const renderStatusPill = (status: MemberCardStatus) => {
        const isActive = status === MemberCardStatus.active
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
                        <TableHead>Card Number</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Member Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Issued At</TableHead>
                        <TableHead className="w-[80px]">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cards.map((card: MemberCard) => (
                        <TableRow key={card.id}>
                            <TableCell>{`**** **** **** ${card.last4_digits}`}</TableCell>
                            <TableCell>{"Virtual Card"}</TableCell>
                            <TableCell>{card.member_name ?? "Unknown"}</TableCell>
                            <TableCell>
                                {renderStatusPill(card.status)}
                            </TableCell>
                            <TableCell>{formatDateToYMD(card.created_at)}</TableCell>
                            <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleDetailClick(card.id)}>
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
