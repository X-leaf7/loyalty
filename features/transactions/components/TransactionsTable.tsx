"use client"

import { formatDateToYMD } from "@/shared/utils"
import type { MemberTransaction } from "../types/transaction"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/ui/table"

interface TransactionsTableProps {
  transactions: MemberTransaction[]
}

export const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Business</TableHead>
            <TableHead>Member</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Adjusted Points</TableHead>
            {/* <TableHead>Related Reward</TableHead>
            <TableHead>Related Event</TableHead> */}
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.id}>
              <TableCell>{tx.business_name}</TableCell>
              <TableCell>{tx.member_name ?? tx.member_email}</TableCell>
              <TableCell className="capitalize">{tx.tx_type}</TableCell>
              <TableCell className="capitalize">{tx.source || '-'}</TableCell>
              <TableCell className="capitalize">{tx.notes || '-'}</TableCell>
              <TableCell>
                <span
                  style={{
                    color:
                      tx.tx_type === "earn"
                        ? "green"
                        : tx.tx_type === "spend"
                          ? "red"
                          : tx.adjusted_points >= 0
                            ? "green"
                            : "red",
                    fontWeight: 500,
                  }}
                >
                  {tx.tx_type === "earn" || (tx.tx_type === "adjustment" && tx.adjusted_points > 0)
                    ? `+${tx.adjusted_points}`
                    : `-${Math.abs(tx.adjusted_points)}`}
                </span>
              </TableCell>
              <TableCell>{formatDateToYMD(tx.created_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
