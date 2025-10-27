// 메시지 API

import { post } from '@/lib/api-client'
import { SendMessageRequest, SendMessageResponse } from '@/types/api'

/**
 * 3.1 메시지 전송 (AI 응답 포함)
 * @param conversationId 대화 ID
 * @param request 메시지 전송 요청 데이터
 * @returns 사용자 메시지 및 AI 응답
 */
export async function sendMessage(
  conversationId: number,
  request: SendMessageRequest
): Promise<SendMessageResponse> {
  return post<SendMessageResponse>(`/api/conversations/${conversationId}/messages`, request)
}

/**
 * STEP 모드 메시지 전송 헬퍼
 * @param conversationId 대화 ID
 * @param content 메시지 내용
 * @param stepIndex 현재 단계 (1~7)
 * @returns 사용자 메시지 및 AI 응답
 */
export async function sendStepMessage(
  conversationId: number,
  content: string,
  stepIndex: number
): Promise<SendMessageResponse> {
  return sendMessage(conversationId, {
    role: 'USER',
    content,
    mode: 'STEP',
    stepIndex,
  })
}

/**
 * CUSTOM 모드 메시지 전송 헬퍼
 * @param conversationId 대화 ID
 * @param content 메시지 내용
 * @param serviceId 서비스 ID (svc-idea, svc-competitor, svc-bm, svc-landing)
 * @returns 사용자 메시지 및 AI 응답
 */
export async function sendCustomMessage(
  conversationId: number,
  content: string,
  serviceId: string
): Promise<SendMessageResponse> {
  return sendMessage(conversationId, {
    role: 'USER',
    content,
    mode: 'CUSTOM',
    serviceId,
  })
}

/**
 * FREE 모드 메시지 전송 헬퍼
 * @param conversationId 대화 ID
 * @param content 메시지 내용
 * @returns 사용자 메시지 및 AI 응답
 */
export async function sendFreeMessage(
  conversationId: number,
  content: string
): Promise<SendMessageResponse> {
  return sendMessage(conversationId, {
    role: 'USER',
    content,
    mode: 'FREE',
  })
}
