"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Copy, Check } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

type MessageBubbleProps = {
  role: "user" | "assistant"
  content: string
  timestamp: Date
  showTimestamp?: boolean
}

export function MessageBubble({ role, content, timestamp, showTimestamp = false }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500",
        role === "user" ? "justify-end" : "justify-start",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {role === "assistant" && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent animate-in zoom-in duration-300">
          <Sparkles className="h-4 w-4 text-accent-foreground" />
        </div>
      )}

      <div className="flex flex-col gap-1 max-w-[80%]">
        <div
          className={cn(
            "rounded-2xl px-4 py-3 transition-all duration-200",
            role === "user"
              ? "bg-accent text-accent-foreground shadow-sm hover:shadow-md"
              : "bg-card text-card-foreground border border-border shadow-sm hover:shadow-md",
          )}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{content}</p>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 px-2 transition-opacity duration-200",
            role === "user" ? "justify-end" : "justify-start",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        >
          {showTimestamp && (
            <span className="text-xs text-muted-foreground">
              {timestamp.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
            {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
          </Button>
        </div>
      </div>

      {role === "user" && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground animate-in zoom-in duration-300">
          U
        </div>
      )}
    </div>
  )
}
