"use client"

import type React from "react"
import Image from "next/image"
import { AlertCircle, Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react"

import { DetailHeader } from "@/shared/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Alert, AlertDescription } from "@/shared/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/ui/select"
import { BACKEND_HOST_URL } from "@/shared/constants"

import { businessService } from "../../service"
import { LoadingSpinner } from "@/shared/components"

interface BusinessUpdateProps {
  id: string
}

export const BusinessUpdate: React.FC<BusinessUpdateProps> = ({ id }) => {
  const [name, setName] = useState("")
  const [status, setStatus] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>("")
  const [imgSrc, setImgSrc] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const router = useRouter()

  const fetchBusiness = useCallback(async () => {
    const res = await businessService.getBusinessById(id)
    console.log("logo url: ", res.logo_url)
    setName(res.name ?? "")
    setStatus(res.status ?? "")
    setPreviewUrl(res.logo_url ?? "")
    if (res.logo_url && res.logo_url.startsWith("/")) {
      setImgSrc(BACKEND_HOST_URL + res.logo_url)
    }
  }, [id, businessService])

  useEffect(() => {
    fetchBusiness()
  }, [])

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const objectUrl = URL.createObjectURL(file)
      setLogoFile(file)
      setPreviewUrl(objectUrl)
      setImgSrc(objectUrl)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      setLogoFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("status", status)
      if (logoFile) formData.append("logo_file", logoFile)

      await businessService.editBusiness(id, formData)

      toast.success("Business updated successfully")

      await fetchBusiness()
      
    } catch (err: any) {
      const error = err?.message || "Update failed"
      setError(error)

    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <DetailHeader title="Update Business" />

      <Card className="mt-6">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Business Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter business name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select business status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo">Logo</Label>

              <div
                className={`border-2 border-dashed rounded-lg p-4 transition-colors ${isDragging ? "border-primary bg-primary/5" : "border-gray-200"
                  }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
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

              {imgSrc && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Preview</p>
                  <div className="border rounded-md p-2 inline-block">
                    <Image
                      src={imgSrc}
                      alt="Logo Preview"
                      width={128}
                      height={128}
                      className="object-contain"
                      onError={() => setImgSrc("/business-placeholder.png")}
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
                {loading ? "Saving..." : "Update Business"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
