"use client"

import type React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState, type FormEvent, type ChangeEvent, useEffect } from "react"
import { AlertCircle, CalendarIcon, Upload } from "lucide-react"

import { DetailHeader } from "@/shared/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Alert, AlertDescription } from "@/shared/components/ui/alert"
import { useBusinessContext } from "@/features/business/providers"

import { rewardService } from "../../services"
import { toast } from "sonner"

export const RewardCreate: React.FC = () => {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [pointsRequired, setPointsRequired] = useState<number | "">("")
  const [limit, setLimit] = useState<number | "">("")
  const [expiryDate, setExpiryDate] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [businessId, setBusinessId] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>("")

  const router = useRouter()
  const { businesses, fetchBusinesses } = useBusinessContext()

  useEffect(() => {
    fetchBusinesses()
  }, [])

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!businessId.trim()) {
      setError("Business ID is required")
      setLoading(false)
      return
    }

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
      formData.append("business_id", businessId)
      formData.append("name", name)
      formData.append("description", description)
      formData.append("points_required", String(pointsRequired))
      if (limit !== "") formData.append("limit", String(limit))
      if (expiryDate) formData.append("expiry_date", new Date(expiryDate).toISOString())
      formData.append("status", "active")
      if (logoFile) formData.append("logo_file", logoFile)

      await rewardService.createReward(formData)
      toast.success("Reward created successfully")
    } catch (err: any) {
      setError(err?.message || "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <DetailHeader title="Create New Reward" />

      <Card className="mt-6">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="business_id">Business</Label>
              <select
                id="business_id"
                value={businessId}
                onChange={(e) => setBusinessId(e.target.value)}
                className="w-full border border-input rounded-md p-2"
              >
                <option value="">Select a business</option>
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Reward Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter reward name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the reward"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="points_required">Points Required</Label>
              <Input
                id="points_required"
                type="number"
                min={0}
                value={pointsRequired}
                onChange={(e) => setPointsRequired(Number(e.target.value))}
                required
                placeholder="Enter how many points are needed"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="limit">Limit (Optional)</Label>
              <Input
                id="limit"
                type="number"
                min={0}
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                placeholder="Enter claim limit"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiry_date">Expiry Date (Optional)</Label>
              <div className="relative">
                <Input
                  id="expiry_date"
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                />
                <CalendarIcon className="absolute top-2.5 right-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo">Logo (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-4">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="relative w-full">
                    <Input
                      id="logo"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10 h-full"
                    />
                    <Button type="button" variant="outline" className="w-full flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      Choose Logo File
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{logoFile ? logoFile.name : "No file chosen"}</p>
                  <p className="text-xs text-muted-foreground">Drag and drop your logo here or click to browse</p>
                </div>
              </div>

              {previewUrl && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Preview</p>
                  <div className="border rounded-md p-2 inline-block">
                    <Image
                      src={previewUrl || "/placeholder.svg"}
                      alt="Logo Preview"
                      width={128}
                      height={128}
                      className="object-contain"
                    />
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
                {loading ? "Creating..." : "Create Reward"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
