import { Badge } from "@/shared/components/ui/badge"
import { cn } from "@/shared/utils/cn"

interface StatusBadgeProps {
  status: string
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant={status === "active" ? "default" : "secondary"}
      className={cn(
        status === "active" ? "bg-purple-500 hover:bg-purple-600" : "bg-blue-500 hover:bg-blue-600",
        className,
      )}
    >
      {status}
    </Badge>
  )
}
