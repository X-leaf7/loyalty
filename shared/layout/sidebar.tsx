"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Gift,
  Settings,
  LogOut,
  Layers,
  CreditCard,
  Activity,
  Building2,
  Receipt,
  Ticket,
  CircuitBoard,
  UserCog,
} from "lucide-react"
import { cn } from "@/shared/utils/cn"
import { useAuthContext } from "@/features/auth/contexts/auth-context"
import { useUIContext } from "./contexts/ui-context"

const categorizedMenu = [
  {
    title: null,
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    title: "Business",
    items: [
      { name: "Business", href: "/business", icon: Building2 },
      { name: "Staff", href: "/staff", icon: UserCog },
      { name: "Tiers", href: "/tiers", icon: Layers },
      { name: "Events", href: "/events", icon: Activity },
      { name: "Rules", href: "/rules", icon: BookOpen },
      { name: "Rewards", href: "/rewards", icon: Gift },
    ],
  },
  {
    title: "Members",
    items: [
      { name: "Members", href: "/members", icon: Users },
      { name: "Cards", href: "/cards", icon: CreditCard },
      { name: "Activities", href: "/activities", icon: Activity },
      { name: "Transactions", href: "/transactions", icon: Receipt },
      { name: "Vouchers", href: "/vouchers", icon: Ticket },
    ],
  },
  {
    title: "Admin",
    items: [
      { name: "Team", href: "/team", icon: UserCog },
      { name: "Simulation", href: "/simulation", icon: CircuitBoard },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarCollapsed, toggleSidebar } = useUIContext()
  const { logout, isLoading } = useAuthContext()

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r bg-background transition-all",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4">
        {!sidebarCollapsed && <h1 className="text-xl font-bold">Loyalty Hub</h1>}
        <button onClick={toggleSidebar} className="rounded-md p-2 hover:bg-muted">
          {sidebarCollapsed ? "→" : "←"}
        </button>
      </div>

      <nav className="space-y-4 px-2">
        {categorizedMenu.map((section, i) => (
          <div key={i} className="space-y-1">
            {section.title && !sidebarCollapsed && (
              <p className="px-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wide border-b border-border">
                {section.title}
              </p>
            )}
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {!sidebarCollapsed && <span>{item.name}</span>}
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="mt-auto px-2 pb-12 pt-4">
        <button
          onClick={logout}
          disabled={isLoading}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <LogOut className="h-5 w-5" />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
