"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Edit, MoreHorizontal } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { Switch } from "@/shared/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu"
import { ConfirmDialog } from "@/shared/components/confirm-dialog"
import { formatDateToYMD } from "@/shared/utils"

import type { Reward, RewardStatus } from "../types"

interface RewardsTableProps {
  rewards: Reward[]
  updateRewardStatus: (id: string, status: "active" | "inactive") => Promise<void>
}

export function RewardsTable({ rewards, updateRewardStatus }: RewardsTableProps) {
  const router = useRouter()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null)
  const [pendingStatus, setPendingStatus] = useState<"active" | "inactive" | null>(null)

  const handleToggleClick = (reward: Reward, nextStatus: "active" | "inactive") => {
    if (reward.status === "expired") return toast.warning("Cannot change status of expired rewards.")
    setSelectedReward(reward)
    setPendingStatus(nextStatus)
    setConfirmOpen(true)
  }

  const handleConfirmToggle = async () => {
    if (!selectedReward || !pendingStatus) return
    try {
      await updateRewardStatus(selectedReward.id, pendingStatus)
      toast.success(`Reward \"${selectedReward.name}\" is now ${pendingStatus}.`)
    } catch {
      toast.error(`Failed to update reward status.`)
    } finally {
      setConfirmOpen(false)
      setSelectedReward(null)
      setPendingStatus(null)
    }
  }

  const handleEditClick = (id: string) => {
    router.push(`rewards/update/${id}`)
  }

  const getRewardStyle = (status: RewardStatus) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-100 text-emerald-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Business</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Points Required</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Expiry Date</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rewards.map((reward) => (
              <TableRow key={reward.id}>
                <TableCell className="font-medium">{reward.name}</TableCell>
                <TableCell className="font-medium">{reward.business_name}</TableCell>
                <TableCell>{reward.description || "-"}</TableCell>
                <TableCell>{reward.points_required}</TableCell>
                <TableCell>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${getRewardStyle(reward.status)}`}
                  >
                    {reward.status.charAt(0).toUpperCase() + reward.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell>{reward.expiry_date ? formatDateToYMD(reward.expiry_date) : "-"}</TableCell>
                <TableCell>{formatDateToYMD(reward.created_at)}</TableCell>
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
                      <DropdownMenuItem onClick={() => handleEditClick(reward.id)}>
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

      <ConfirmDialog
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirmToggle}
        title={`Set Reward Status to \"${pendingStatus}\"`}
        description={`Are you sure you want to mark \"${selectedReward?.name}\" as \"${pendingStatus}\"?`}
      />
    </>
  )
}
