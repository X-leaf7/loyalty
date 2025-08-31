"use client"

import { useRouter } from "next/navigation"
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect
} from "react"

import { authService } from "../services"
import type { User } from "../types/user"
import { onIdTokenChanged } from "firebase/auth"
import { firebaseAuth } from "@/shared/lib"

interface AuthContextState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  isInitialized: boolean
}

interface AuthContextValue extends AuthContextState {
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthContextState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isInitialized: false,
  })
  const router = useRouter()

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    try {
      const { user } = await authService.login(email, password)

      setState({
        user,
        isAuthenticated: true,
        isLoading: false,
        isInitialized: true,
      })

      console.log('login succeed')
    } catch (error) {
      console.error("Login failed:", error)
      setState((prev) => ({ ...prev, isLoading: false }))
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }))
    try {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
      })

      router.push("/login")
    } catch (error) {
      console.error("Logout failed:", error)
      setState((prev) => ({ ...prev, isLoading: false }))
    }
  }, [router])

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(firebaseAuth, async (user) => {
      if (user) {
        const token = await user.getIdToken()
        await fetch('/api/auth/refresh-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider")
  }
  return context
}
