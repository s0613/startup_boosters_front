"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

type ServiceSelectionCardProps = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  estimatedTime: string
  selected: boolean
  onToggle: (id: string) => void
}

export function ServiceSelectionCard({
  id,
  icon: Icon,
  title,
  description,
  estimatedTime,
  selected,
  onToggle,
}: ServiceSelectionCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className={cn(
        "relative cursor-pointer p-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-3",
        "hover:shadow-lg hover:scale-[1.02]",
        selected && "border-accent bg-accent/5 shadow-md",
      )}
      onClick={() => onToggle(id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-3">
        <Checkbox checked={selected} onCheckedChange={() => onToggle(id)} className="mt-1" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300",
                selected ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
                isHovered && "scale-110",
              )}
            >
              <Icon className="h-4 w-4" />
            </div>
            <h3 className="font-semibold text-foreground">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          <p className="text-xs text-muted-foreground">예상 소요 시간: {estimatedTime}</p>
        </div>
      </div>
    </Card>
  )
}
