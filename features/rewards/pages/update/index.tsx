"use client"

import Image from "next/image"
import type React from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { AlertCircle, CalendarIcon, Upload } from "lucide-react"
import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent
} from "react"

import { DetailHeader } from "@/shared/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Alert, AlertDescription } from "@/shared/components/ui/alert"
import { BACKEND_HOST_URL } from "@/shared/constants"

import { rewardService } from "../../services"

interface RewardUpdateProps {
  rewardId: string
}

export const RewardUpdate: React.FC<RewardUpdateProps> = ({ rewardId }) => {
  const router = useRouter()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [pointsRequired, setPointsRequired] = useState<number | "">("")
  const [limit, setLimit] = useState<number | "">("")
  const [expiryDate, setExpiryDate] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [imgSrc, setImgSrc] = useState<string>("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchReward = useCallback(async () => {
    try {
      setLoading(true)

      const data = await rewardService.getRewardById(rewardId)
      setName(data.name)
      setDescription(data.description || "")
      setPointsRequired(data.points_required)
      setLimit(data.limit ?? "")
      setExpiryDate(data.expiry_date ? data.expiry_date.slice(0, 10) : "")
      if (data.logo_url) {
        const fullUrl = data.logo_url.startsWith("/") ? BACKEND_HOST_URL + data.logo_url : data.logo_url
        setImgSrc(fullUrl)
      }
    } catch (err: any) {
      setError(err?.message || "Failed to load reward")
    } finally {
      setLoading(false)
    }
  }, [rewardId])

  useEffect(() => {
    fetchReward()
  }, [fetchReward])

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      setImgSrc(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!name.trim()) {
      setError("Reward name is required")
      setLoading(false)
      return
    }

    if (!pointsRequired || isNaN(Number(pointsRequired))) {
      setError("Points required must be a valid number")
      setLoading(false)
      return
    }

    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("description", description)
      formData.append("points_required", String(pointsRequired))
      formData.append("limit", limit ? String(limit) : "")
      formData.append("expiry_date", expiryDate ? new Date(expiryDate).toISOString() : "")
      if (logoFile) formData.append("logo_file", logoFile)

      await rewardService.editReward(rewardId, formData)

      toast.success('Reward updated successfully')
    } catch (err: any) {
      setError(err?.message || "Update failed")

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <DetailHeader title="Update Reward" />
      <Card className="mt-6">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Reward Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="points_required">Points Required</Label>
              <Input id="points_required" type="number" value={pointsRequired} onChange={(e) => setPointsRequired(Number(e.target.value))} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="limit">Limit (Optional)</Label>
              <Input id="limit" type="number" value={limit} onChange={(e) => setLimit(Number(e.target.value))} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiry_date">Expiry Date (Optional)</Label>
              <div className="relative">
                <Input id="expiry_date" type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
                <CalendarIcon className="absolute top-2.5 right-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo">Reward Image</Label>
              <div className="relative w-full">
                <Input id="logo" type="file" accept="image/*" onChange={handleLogoChange} className="absolute inset-0 opacity-0 cursor-pointer z-10 h-full" />
                <Button type="button" variant="outline" className="w-full flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Reward Image
                </Button>
              </div>

              {imgSrc && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Preview</p>
                  <div className="border rounded-md p-2 inline-block">
                    <Image src={imgSrc} alt="Reward Preview" width={128} height={128} className="object-contain" onError={() => setImgSrc("/placeholder.svg")} />
                  </div>
                </div>
              )}
            </div>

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
