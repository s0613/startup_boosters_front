// 대화 관리 API

import { get, post, del } from '@/lib/api-client'
import {
  Conversation,
  ConversationListResponse,
  CreateConversationRequest,
  CreateConversationResponse,
} from '@/types/api'

/**
 * 2.1 대화 목록 조회
 * @returns 대화 목록
 */
export async function getConversations(): Promise<ConversationListResponse> {
  return get<ConversationListResponse>('/api/conversations')
}

/**
 * 2.2 대화 생성
 * @param request 대화 생성 요청 데이터
 * @returns 생성된 대화 정보
 */
export async function createConversation(
  request: CreateConversationRequest
): Promise<CreateConversationResponse> {
  return post<CreateConversationResponse>('/api/conversations', request)
}

/**
 * 2.3 대화 상세 조회
 * @param id 대화 ID
 * @returns 대화 상세 정보 (메시지 포함)
 */
export async function getConversation(id: number): Promise<Conversation> {
  return get<Conversation>(`/api/conversations/${id}`)
}

/**
 * 2.4 대화 삭제
 * @param id 대화 ID
 * @returns void
 */
export async function deleteConversation(id: number): Promise<void> {
  return del<void>(`/api/conversations/${id}`)
}
