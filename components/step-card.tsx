"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import { useState } from "react"

type StepCardProps = {
  icon: LucideIcon
  title: string
  description: string
  onClick?: () => void
  variant?: "default" | "accent"
}

export function StepCard({ icon: Icon, title, description, onClick, variant = "default" }: StepCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Button
      variant="outline"
      className={cn(
        "h-auto flex-col items-start gap-3 p-4 text-left transition-all duration-300 animate-in fade-in slide-in-from-bottom-3",
        "hover:scale-[1.02] hover:shadow-lg",
        variant === "accent" && "border-accent/50 bg-accent/5",
      )}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 w-full">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300",
            variant === "accent" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
            isHovered && "scale-110 rotate-3",
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-semibold text-foreground">{title}</span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </Button>
  )
}
