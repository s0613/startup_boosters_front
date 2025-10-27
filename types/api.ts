// API 타입 정의

// ==================== 공통 타입 ====================

export type ConversationMode = 'STEP' | 'CUSTOM' | 'FREE'
export type MessageRole = 'USER' | 'ASSISTANT'
export type ExportFormat = 'PDF' | 'MARKDOWN' | 'TXT' | 'JSON'
export type UserPlan = 'FREE' | 'PRO' | 'ENTERPRISE'

export interface ApiError {
  timestamp: string
  status: number
  error: string
  message: string
  path: string
}

// ==================== 인증 (Authentication) ====================

export interface GoogleAuthResponse {
  authorizationUrl: string
  state: string
  expiresInSeconds: number
}

export interface AuthSuccessResponse {
  user: UserProfile
  redirectUrl: string
}

export interface UserProfile {
  id: number
  email: string
  name: string
  avatarUrl: string
  plan: UserPlan
}

// ==================== 대화 (Conversations) ====================

export interface Conversation {
  id: number
  title: string
  mode: ConversationMode
  currentStep?: number
  stepAnswers?: Record<string, string>
  lastMessage?: string
  messages?: Message[]
  createdAt: string
  updatedAt: string
}

export interface ConversationListResponse {
  conversations: Array<{
    id: number
    title: string
    mode: ConversationMode
    lastMessage: string
    updatedAt: string
  }>
}

export interface CreateConversationRequest {
  title: string
  mode: ConversationMode
}

export interface CreateConversationResponse {
  id: number
  title: string
  mode: ConversationMode
  currentStep: number
  createdAt: string
}

// ==================== 메시지 (Messages) ====================

export interface Message {
  id: number
  role: MessageRole
  content: string
  createdAt: string
}

export interface SendMessageRequest {
  role: MessageRole
  content: string
  mode: ConversationMode
  stepIndex?: number // STEP 모드에서 필수
  serviceId?: string // CUSTOM 모드에서 필수
}

export interface SendMessageResponse {
  userMessage: Message
  aiMessage: Message
  conversation: {
    id: number
    mode: ConversationMode
    currentStep: number
    stepAnswers: Record<string, string>
    updatedAt: string
  }
}

// ==================== 내보내기 (Export) ====================

export interface ExportRequest {
  conversationId: number
  format: ExportFormat
}

export interface ExportResponse {
  url: string
  format: ExportFormat
  filename: string
  expiresInSeconds: number
}

// ==================== 공유 (Share) ====================

export interface CreateShareRequest {
  conversationId: number
  expirationDays?: number | null
}

export interface ShareResponse {
  shareId: string
  shareUrl: string
  expiresAt?: string
  createdAt: string
}

export interface SharedConversationResponse {
  shareId: string
  conversation: {
    title: string
    mode: ConversationMode
    createdAt: string
  }
  messages: Message[]
  latestReport?: string
  sharedAt: string
  viewCount: number
}
