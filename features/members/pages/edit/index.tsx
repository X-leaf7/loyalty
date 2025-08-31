"use client"

import { useState, useEffect, type FormEvent, useCallback } from "react"
import { useRouter } from "next/navigation"
import { AlertCircle } from "lucide-react"

import { DetailHeader } from "@/shared/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Alert, AlertDescription } from "@/shared/components/ui/alert"
import { memberService } from "../../services"
import type { Member } from "../../types"
import { toast } from "sonner"

interface UserEditProps {
  id: string
}

export const UserEdit: React.FC<UserEditProps> = ({ id }) => {
  const router = useRouter()

  const [member, setMember] = useState<Member | null>(null)
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchMember = useCallback(async () => {
    if (!id) return
    try {
      const data = await memberService.getMember(id)
      setMember(data)
      setFullName(data.full_name)
      setPhone(data.phone)
    } catch (err: any) {
      setError(err?.message || "Failed to fetch user")
    }
  }, [id])

  useEffect(() => {
    fetchMember()
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!member) {
      return
    }

    try {
      await memberService.updateUser(member?.user_id, {
        full_name: fullName,
        phone: phone,
      })
      toast.success("User updated successfully.")
      fetchMember()
      // router.push("/users")
    } catch (err: any) {
      const message = err?.message || "Failed to update user"
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  if (!member) {
    return null
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <DetailHeader title="Edit the user" />

      <Card className="mt-6">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {member && (
              <>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={member.email} readOnly disabled />
                </div>

                <div className="space-y-2">
                  <Label>Business</Label>
                  <Input value={member.business_name} readOnly disabled />
                </div>

                <div className="space-y-2">
                  <Label>Tier</Label>
                  <Input value={member.tier_name || "-"} readOnly disabled />
                </div>

                <div className="space-y-2">
                  <Label>Points Balance</Label>
                  <Input value={member.points_balance.toString()} readOnly disabled />
                </div>
              </>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}