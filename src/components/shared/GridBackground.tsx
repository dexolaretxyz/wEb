import * as React from "react"
import { cn } from "@/lib/utils"

export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 pointer-events-none opacity-8 dark:opacity-15",
        className
      )}
      style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
        backgroundSize: "20px 20px",
      }}
      aria-hidden="true"
    />
  )
}
