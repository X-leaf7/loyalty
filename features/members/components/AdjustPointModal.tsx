"use client"

import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/shared/components/ui/dialog"
import { Input } from "@/shared/components/ui/input"
import { Button } from "@/shared/components/ui/button"
import { LoadingSpinner } from "@/shared/components"
import { memberService } from "@/features/members/services"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/shared/components/ui/radio-group"
import { AdjustMemberPointsPayload } from "../types"

interface AdjustPointsModalProps {
  open: boolean
  onClose: () => void
  memberId: string
  onSuccess: () => void
}

export const AdjustPointsModal: React.FC<AdjustPointsModalProps> = ({
  open,
  onClose,
  memberId,
  onSuccess,
}) => {
  const [currentPoints, setCurrentPoints] = useState<number | null>(null)
  const [amount, setAmount] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [mode, setMode] = useState<"add" | "subtract">("add")
  const [saving, setSaving] = useState(false)

  // Re-fetch fresh balance whenever the modal opens
  useEffect(() => {
    if (!open) return
      ; (async () => {
        const member = await memberService.getMember(memberId)
        setCurrentPoints(member.points_balance)
      })()
  }, [open, memberId])

  const parsedAmount = parseInt(amount, 10)

  const handleSave = async () => {
    if (!parsedAmount || parsedAmount <= 0) return
    const signedAmount = mode === "subtract" ? -parsedAmount : parsedAmount

    setSaving(true)
    try {
      const payload: AdjustMemberPointsPayload = {
        delta: signedAmount,
        description: description
      }
      await memberService.adjustMemberPoints(memberId, payload)
      onSuccess()
      onClose()
    } finally {
      setSaving(false)
      setAmount("")
      setMode("add")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Adjust Member Points</DialogTitle>
          <DialogDescription>
            Choose whether to add or subtract, then enter a positive whole
            number.
          </DialogDescription>
        </DialogHeader>

        {currentPoints === null ? (
          <LoadingSpinner />
        ) : (
          <>
            <p>
              <span className="font-medium">Current balance:</span>{" "}
              {currentPoints.toLocaleString()}
            </p>

            {/* Add / subtract selector */}
            <RadioGroup
              value={mode}
              onValueChange={(v) =>
                setMode(v as "add" | "subtract")
              }
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="add" id="add" />
                <label htmlFor="add">Add</label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="subtract" id="subtract" />
                <label htmlFor="subtract">Subtract</label>
              </div>
            </RadioGroup>

            {/* Amount input */}
            <Input
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="Amount"
              value={amount}
              /* Block unwanted keys up-front */
              onKeyDown={(e) => {
                // Reject minus, plus, E/e (scientific notation) and decimal point
                if (["-", "+", "e", "E", "."].includes(e.key)) {
                  e.preventDefault()
                }
              }}
              /* Sanitise pasted / programmatic input */
              onChange={(e) => {
                const raw = e.target.value
                if (raw === "") {
                  setAmount("")
                  return
                }

                const n = Number(raw)
                if (Number.isNaN(n) || n <= 0) return   // ignore negatives & junk
                setAmount(Math.floor(n).toString())     // keep it an integer string
              }}
            />

            {/* Description input */}
            <Input
              type="text"
              placeholder="Description (Optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={
              saving ||
              !parsedAmount ||
              parsedAmount <= 0 ||
              currentPoints === null
            }
          >
            {saving ? "Saving…" : "Apply"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}