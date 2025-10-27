"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Menu, Sparkles, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { ConversationItem } from "@/components/conversation-item"
import { SettingsDialog } from "@/components/settings-dialog"
import { GoogleLoginModal } from "@/components/google-login-modal"
import { useAuthContext } from "@/contexts/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Message } from "@/components/chat-interface"

export type Conversation = {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
  messages: Message[]
  mode?: "step-by-step" | "custom" | null
  currentStep?: number
  stepAnswers?: Record<number, string>
  selectedServices?: string[]
  customAnswers?: Record<string, string>
  currentCustomService?: number
}

type ConversationSidebarProps = {
  isOpen: boolean
  conversations: Conversation[]
  activeConversationId: string
  onClose: () => void
  onNewConversation: () => void
  onConversationClick: (id: string) => void
  onDeleteConversation: (id: string) => void
}

export function ConversationSidebar({
  isOpen,
  conversations,
  activeConversationId,
  onClose,
  onNewConversation,
  onConversationClick,
  onDeleteConversation,
}: ConversationSidebarProps) {
  const { user, isAuthenticated, logout } = useAuthContext()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 h-screen shrink-0 z-10",
        isOpen ? "w-64" : "w-0 overflow-hidden",
      )}
    >
      {isOpen && (
        <>
          <div className="flex items-center justify-between border-b border-sidebar-border p-4 shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="font-semibold text-sidebar-foreground">창업 Boosters</span>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <Menu className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-3 shrink-0">
            <Button
              variant="outline"
              className="w-full justify-start gap-2 bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80"
              onClick={onNewConversation}
            >
              <Plus className="h-4 w-4" />
              새로운 대화
            </Button>
          </div>

          <ScrollArea className="flex-1 px-3">
            <div className="space-y-2 pb-4">
              {conversations.map((conv) => (
                <ConversationItem
                  key={conv.id}
                  id={conv.id}
                  title={conv.title}
                  lastMessage={conv.lastMessage}
                  timestamp={conv.timestamp}
                  isActive={conv.id === activeConversationId}
                  onClick={() => onConversationClick(conv.id)}
                  onDelete={() => onDeleteConversation(conv.id)}
                />
              ))}
            </div>
          </ScrollArea>

          <div className="border-t border-sidebar-border p-4 shrink-0">
            {!isAuthenticated ? (
              <div className="mb-3">
                <GoogleLoginModal />
              </div>
            ) : (
              <div className="mb-3">
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4" />
                  로그아웃
                </Button>
              </div>
            )}
            
            <div className="flex items-center gap-3">
              {isAuthenticated && user ? (
                <>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatarUrl || undefined} />
                    <AvatarFallback>
                      {user.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-sm">
                    <div className="font-medium text-sidebar-foreground">{user.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {user.email} • {user.plan}
                    </div>
                  </div>
                  <SettingsDialog />
                </>
              ) : (
                <>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                    G
                  </div>
                  <div className="flex-1 text-sm">
                    <div className="font-medium text-sidebar-foreground">게스트</div>
                    <div className="text-xs text-muted-foreground">로그인하세요</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </aside>
  )
}
