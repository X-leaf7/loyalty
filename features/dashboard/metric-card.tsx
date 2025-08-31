import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/shared/components/ui/card"
import { cn } from "@/shared/utils/cn"

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  description: string
  icon: LucideIcon
}

export function MetricCard({
  title,
  value,
  change,
  trend,
  description,
  icon: Icon
}: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="mt-2">
          <p className="text-2xl font-bold">{value}</p>
          <p className="flex items-center text-xs">
            <span className={cn("mr-1", trend === "up" && "text-emerald-500", trend === "down" && "text-red-500")}>
              {change}
            </span>
            <span className="text-muted-foreground">{description}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
