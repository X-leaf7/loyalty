"use client"

import type React from "react"
import Image from "next/image"
import { AlertCircle, Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, type ChangeEvent, type FormEvent } from "react"

import { DetailHeader } from "@/shared/layout"
import { Button } from "@/shared/components/ui/button"
import { Input } from "@/shared/components/ui/input"
import { Label } from "@/shared/components/ui/label"
import { Card, CardContent } from "@/shared/components/ui/card"
import { Alert, AlertDescription } from "@/shared/components/ui/alert"
import { businessService } from "../../service"

export const BusinessCreate: React.FC = () => {
  const [name, setName] = useState("")
  const [status, setStatus] = useState("")
  const [businessAdminEmail, setBusinessAdminEmail] = useState("")
  const [businessAdminPassword, setBusinessAdminPassword] = useState("")
  const [businessAdminPasswordConfirm, setBusinessAdminPasswordConfirm] = useState("")
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [formErrors, setFormErrors] = useState<{
    name?: string
    email?: string
    password?: string
    passwordConfirm?: string
  }>({})

  const router = useRouter()

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      setPreviewUrl(URL.createObjectURL(file))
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

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const isValid = emailRegex.test(email)

    setFormErrors((prev) => ({
      ...prev,
      email: isValid ? undefined : "Please enter a valid email address",
    }))

    return isValid
  }

  const validatePassword = (password: string): boolean => {
    const hasMinLength = password.length >= 8
    const hasNumber = /\d/.test(password)
    const hasLetter = /[a-zA-Z]/.test(password)
    const isValid = hasMinLength && hasNumber && hasLetter

    setFormErrors((prev) => ({
      ...prev,
      password: isValid
        ? undefined
        : !hasMinLength
          ? "Password must be at least 8 characters long"
          : "Password must contain at least one letter and one number",
    }))

    return isValid
  }

  const validatePasswordMatch = (password?: string, confirmPassword?: string): boolean => {
    const pwd = password ?? businessAdminPassword
    const confirmPwd = confirmPassword ?? businessAdminPasswordConfirm
    const isValid = pwd === confirmPwd && pwd.length > 0

    setFormErrors((prev) => ({
      ...prev,
      passwordConfirm: isValid ? undefined : "Passwords do not match",
    }))

    return isValid
  }

  const validateName = (name: string): boolean => {
    const isValid = name.trim().length >= 2

    setFormErrors((prev) => ({
      ...prev,
      name: isValid ? undefined : "Business name must be at least 2 characters long",
    }))

    return isValid
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Validate all fields
    const isNameValid = validateName(name)
    const isEmailValid = validateEmail(businessAdminEmail)
    const isPasswordValid = validatePassword(businessAdminPassword)
    const isPasswordMatchValid = validatePasswordMatch(businessAdminPassword, businessAdminPasswordConfirm)

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isPasswordMatchValid) {
      setLoading(false)
      return
    }

    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("status", status)
      formData.append("business_admin_email", businessAdminEmail)
      formData.append("business_admin_password", businessAdminPassword)
      if (logoFile) formData.append("logo_file", logoFile)

      const newBusiness = await businessService.createBusiness(formData)
      router.push(`/business`)
    } catch (err: any) {
      setError(err?.message || "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <DetailHeader title="Create New Business" />

      <Card className="mt-6">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Business Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  validateName(e.target.value)
                }}
                required
                placeholder="Enter business name"
                className={formErrors.name ? "border-red-500" : ""}
              />
              {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_admin_email">Business Admin Email</Label>
              <Input
                id="business_admin_email"
                type="email"
                value={businessAdminEmail}
                onChange={(e) => {
                  setBusinessAdminEmail(e.target.value)
                  validateEmail(e.target.value)
                }}
                required
                placeholder="Enter admin email address"
                className={formErrors.email ? "border-red-500" : ""}
              />
              {formErrors.email && <p className="text-sm text-red-500">{formErrors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_admin_password">Business Admin Password</Label>
              <Input
                id="business_admin_password"
                type="password"
                value={businessAdminPassword}
                onChange={(e) => {
                  setBusinessAdminPassword(e.target.value)
                  validatePassword(e.target.value)
                  if (businessAdminPasswordConfirm) {
                    validatePasswordMatch(e.target.value, businessAdminPasswordConfirm)
                  }
                }}
                required
                placeholder="Enter admin password"
                minLength={8}
                className={formErrors.password ? "border-red-500" : ""}
              />
              {formErrors.password && <p className="text-sm text-red-500">{formErrors.password}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_admin_password_confirm">Business Admin Password Confirm</Label>
              <Input
                id="business_admin_password_confirm"
                type="password"
                value={businessAdminPasswordConfirm}
                onChange={(e) => {
                  setBusinessAdminPasswordConfirm(e.target.value)
                  validatePasswordMatch(businessAdminPassword, e.target.value)
                }}
                required
                placeholder="Confirm admin password"
                minLength={8}
                className={formErrors.passwordConfirm ? "border-red-500" : ""}
              />
              {formErrors.passwordConfirm && <p className="text-sm text-red-500">{formErrors.passwordConfirm}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo">Logo (Optional)</Label>

              <div
                className={`border-2 border-dashed rounded-lg p-4 transition-colors ${
                  isDragging ? "border-primary bg-primary/5" : "border-gray-200"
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
              <Button
                type="submit"
                disabled={
                  loading ||
                  !name ||
                  !businessAdminEmail ||
                  !businessAdminPassword ||
                  !businessAdminPasswordConfirm ||
                  Object.values(formErrors).some((error) => error !== undefined)
                }
              >
                {loading ? "Creating..." : "Create Business"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
