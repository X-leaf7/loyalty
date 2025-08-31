"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthContext } from "../contexts/auth-context"

export function useAuthGuard() {
  const { isAuthenticated, isInitialized } = useAuthContext()
  const router = useRouter()

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, isInitialized, router])

  return { isAuthenticated, isInitialized }
}
