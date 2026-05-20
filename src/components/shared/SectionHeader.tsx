import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string
  heading: string
  subtext?: string
  align?: "left" | "center"
}

export function SectionHeader({
  eyebrow,
  heading,
  subtext,
  align = "left",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 mb-12",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="text-brand-glow text-xs font-mono uppercase tracking-widest font-semibold">
          {eyebrow}
        </span>
      )}
      <h2 className="font-grotesk text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
        {heading}
      </h2>
      {subtext && (
        <p className="text-muted-foreground max-w-2xl text-lg">
          {subtext}
        </p>
      )}
    </div>
  )
}
