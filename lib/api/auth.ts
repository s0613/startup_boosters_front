// 인증 API

import { get, post } from '@/lib/api-client'
import { GoogleAuthResponse, UserProfile } from '@/types/api'

/**
 * 1.1 Google OAuth 로그인 시작
 * @returns Google OAuth 인증 URL 및 state
 */
export async function startGoogleLogin(): Promise<GoogleAuthResponse> {
  return post<GoogleAuthResponse>('/api/auth/google', {}, { requireAuth: false })
}

/**
 * 1.3 프로필 조회
 * @returns 사용자 프로필 정보
 */
export async function getProfile(): Promise<UserProfile> {
  return get<UserProfile>('/api/auth/profile')
}

/**
 * 1.4 로그아웃
 * @returns void
 */
export async function logout(): Promise<void> {
  return post<void>('/api/auth/logout', {})
}

/**
 * Google OAuth 로그인 플로우 시작 헬퍼 함수
 * authorizationUrl로 리다이렉트합니다.
 */
export async function redirectToGoogleLogin(): Promise<void> {
  const { authorizationUrl } = await startGoogleLogin()
  window.location.href = authorizationUrl
}
