"use client"

import { Sparkles } from "lucide-react"

export function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent">
        <Sparkles className="h-4 w-4 text-accent-foreground animate-pulse" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl bg-card px-4 py-3 border border-border">
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
        <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
      </div>
    </div>
  )
}
