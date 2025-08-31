import { delay } from "@/shared/utils/delay"
import type { AuthService } from "../types"
import type { User } from "@/features/auth/types/user"

const mockUser: User = {
  id: "1",
  name: "Admin User",
  email: "admin@example.com",
  role: "admin",
}

const MOCK_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZSI6IkFkbWluIFVzZXIiLCJpYXQiOjE2MTYyMzkwMjJ9"

export const mockAuthService: AuthService = {
  async login(email, password) {
    await delay(1000)
    if (email && password) {
      return {
        user: { ...mockUser },
        token: MOCK_TOKEN,
      }
    }
    throw new Error("Invalid credentials")
  },

  async logout() {
    await delay(500)
    return true
  },

  async getCurrentUser(token) {
    await delay(500)
    if (token === MOCK_TOKEN) {
      return { ...mockUser }
    }
    throw new Error("Invalid token")
  },
}
