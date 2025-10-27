"use client"

import { MessageSquare, Trash2, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { useState } from "react"

type ConversationItemProps = {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
  isActive: boolean
  onClick: () => void
  onDelete: () => void
}

export function ConversationItem({
  id,
  title,
  lastMessage,
  timestamp,
  isActive,
  onClick,
  onDelete,
}: ConversationItemProps) {
  const [isHovered, setIsHovered] = useState(false)

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "방금 전"
    if (minutes < 60) return `${minutes}분 전`
    if (hours < 24) return `${hours}시간 전`
    if (days < 7) return `${days}일 전`
    return date.toLocaleDateString("ko-KR", { month: "short", day: "numeric" })
  }

  return (
    <div
      className={cn(
        "group relative flex w-full flex-col items-start gap-1 rounded-lg p-3 text-left transition-all duration-200",
        isActive ? "bg-sidebar-accent shadow-sm" : "hover:bg-sidebar-accent/50",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button onClick={onClick} className="flex w-full flex-col gap-1">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <MessageSquare className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-sm font-medium text-sidebar-foreground truncate">{title}</span>
          </div>
          <span className="text-xs text-muted-foreground shrink-0 ml-2">{formatTimestamp(timestamp)}</span>
        </div>
        <p className="line-clamp-1 text-xs text-muted-foreground pl-5">{lastMessage}</p>
      </button>

      {isHovered && (
        <div className="absolute right-2 top-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onDelete} className="text-destructive">
                <Trash2 className="h-3 w-3 mr-2" />
                삭제
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  )
}
