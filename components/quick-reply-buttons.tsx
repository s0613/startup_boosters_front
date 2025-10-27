"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type QuickReplyButtonsProps = {
  options: string[]
  onSelect: (option: string) => void
}

export function QuickReplyButtons({ options, onSelect }: QuickReplyButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {options.map((option, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={() => onSelect(option)}
          className={cn(
            "bg-card hover:bg-accent hover:text-accent-foreground transition-all duration-200",
            "animate-in fade-in slide-in-from-bottom-3",
          )}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
