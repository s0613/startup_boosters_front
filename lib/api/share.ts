// 공유 API

import { get, post, del } from '@/lib/api-client'
import { CreateShareRequest, ShareResponse, SharedConversationResponse } from '@/types/api'

/**
 * 5.1 공유 링크 생성
 * @param request 공유 링크 생성 요청 데이터
 * @returns 공유 링크 정보
 */
export async function createShareLink(request: CreateShareRequest): Promise<ShareResponse> {
  return post<ShareResponse>('/api/share', request)
}

/**
 * 5.2 공유 링크로 대화 조회
 * @param shareId 공유 링크 ID
 * @returns 공유된 대화 정보 (인증 불필요)
 */
export async function getSharedConversation(
  shareId: string
): Promise<SharedConversationResponse> {
  return get<SharedConversationResponse>(`/api/share/${shareId}`, { requireAuth: false })
}

/**
 * 5.3 공유 링크 삭제
 * @param shareId 공유 링크 ID
 * @returns void
 */
export async function deleteShareLink(shareId: string): Promise<void> {
  return del<void>(`/api/share/${shareId}`)
}

/**
 * 무제한 공유 링크 생성 헬퍼
 * @param conversationId 대화 ID
 * @returns 공유 링크 정보
 */
export async function createPermanentShareLink(
  conversationId: number
): Promise<ShareResponse> {
  return createShareLink({ conversationId, expirationDays: null })
}

/**
 * 7일 만료 공유 링크 생성 헬퍼
 * @param conversationId 대화 ID
 * @returns 공유 링크 정보
 */
export async function create7DayShareLink(conversationId: number): Promise<ShareResponse> {
  return createShareLink({ conversationId, expirationDays: 7 })
}

/**
 * 30일 만료 공유 링크 생성 헬퍼
 * @param conversationId 대화 ID
 * @returns 공유 링크 정보
 */
export async function create30DayShareLink(conversationId: number): Promise<ShareResponse> {
  return createShareLink({ conversationId, expirationDays: 30 })
}
