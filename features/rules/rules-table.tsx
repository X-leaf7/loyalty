"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MoreHorizontal, Edit, Trash, Copy } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { Switch } from "@/shared/components/ui/switch"
import { ConfirmDialog } from "@/shared/components/confirm-dialog"
import { formatDateToYMD, renderJson } from "@/shared/utils"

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

import type { Rule } from "./types"
import { useRulesContext } from "./providers/rules-context"

interface RulesTableProps {
  rules: Rule[]
  fetchData: () => Promise<void>
}

export function RulesTable({ rules, fetchData }: RulesTableProps) {
  const router = useRouter()
  const { updateRuleStatus } = useRulesContext()

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [selectedRule, setSelectedRule] = useState<Rule | null>(null)
  const [pendingStatus, setPendingStatus] = useState<boolean | null>(null)

  const handleToggleClick = (rule: Rule, nextStatus: boolean) => {
    setSelectedRule(rule)
    setPendingStatus(nextStatus)
    setConfirmOpen(true)
  }

  const handleConfirmToggle = async () => {
    if (!selectedRule || pendingStatus === null) return
    try {
      await updateRuleStatus(selectedRule.id, pendingStatus)
      await fetchData()
    } catch (err) {
      // Optional: toast error
    } finally {
      setConfirmOpen(false)
      setSelectedRule(null)
      setPendingStatus(null)
    }
  }

  const renderStatusPill = (isActive: boolean) => {
      const colorClass = isActive ? "bg-purple-400 text-white" : "bg-gray-300 text-gray-700"
      const str = isActive ? "Active" : "Inactive"
  
      return (
        <span
          className={`px-3 py-1 text-sm font-medium rounded-full ${colorClass}`}
        >
          {str}
        </span>
      )
    }

  const onEditSelected = (ruleId: string) => {
    router.push(`rules/${ruleId}`)
  }

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Business</TableHead>
              <TableHead>Condition</TableHead>
              <TableHead>Effect</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-[80px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((rule) => (
              <TableRow key={rule.id}>
                <TableCell className="font-medium">{rule.name}</TableCell>
                <TableCell className="font-medium">{rule.business_name}</TableCell>
                <TableCell>{renderJson(rule.condition_json)}</TableCell>
                <TableCell>{renderJson(rule.effect_json)}</TableCell>
                {/* <TableCell>
                  <Switch
                    checked={rule.is_active}
                    onCheckedChange={(checked) =>
                      handleToggleClick(rule, checked)
                    }
                  />
                </TableCell> */}
                <TableCell>{renderStatusPill(rule.is_active)}</TableCell>
                <TableCell>{rule.priority}</TableCell>
                <TableCell>{formatDateToYMD(rule.created_at)}</TableCell>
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
                      <DropdownMenuItem onClick={() => onEditSelected(rule.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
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
        onConfirm={handleConfirmToggle}
        title={`${pendingStatus === false ? 'Disable' : 'Enable'} Rule`}
        description={`Do you really want to ${pendingStatus === false ? 'disable' : 'enable'} "${selectedRule?.name}"?`}
      />
    </>
  )
}
