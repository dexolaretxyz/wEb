import * as React from "react"
import { cn } from "@/lib/utils"

export function GlowCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-card-border bg-white/5 dark:bg-white/3 backdrop-blur-sm",
        "transition-all duration-300",
        "hover:border-brand-glow/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
