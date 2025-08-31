import type { AuthService } from "../types"

export const realAuthService: AuthService = {
  async login(email, password) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (!res.ok) {
      throw new Error('Login failed')
    }

    const user = await res.json()
    return user
  },

  async logout() {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      })
  
      if (!res.ok) {
        console.error("Logout request failed")
        return false
      }
  
      const data = await res.json()
      return data.success
    } catch (error) {
      console.error("Logout error:", error)
      return false
    }
  },
  
  async getCurrentUser() {
    const res = await fetch('/api/auth/me', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    if (!res.ok) {
      throw new Error('Getting user failed')
    }

    const user = await res.json()
    return user
  },
}
