"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

interface UIContextState {
  sidebarCollapsed: boolean
}

interface UIContextValue extends UIContextState {
  toggleSidebar: () => void
}

const UIContext = createContext<UIContextValue | undefined>(undefined)

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UIContextState>({
    sidebarCollapsed: false,
  })

  const toggleSidebar = useCallback(() => {
    setState((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))
  }, [])

  return <UIContext.Provider value={{ ...state, toggleSidebar }}>{children}</UIContext.Provider>
}

export function useUIContext() {
  const context = useContext(UIContext)
  if (context === undefined) {
    throw new Error("useUIContext must be used within a UIProvider")
  }
  return context
}
