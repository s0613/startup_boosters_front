"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AuthCallbackPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function handleCallback() {
      try {
        // URL에서 code와 state 추출
        const urlParams = new URLSearchParams(window.location.search)
        const code = urlParams.get('code')
        const state = urlParams.get('state')

        if (!code || !state) {
          throw new Error('Missing code or state')
        }

        // 백엔드 콜백 API 호출
        const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
        const response = await fetch(
          `${backendBaseUrl}/api/auth/callback?code=${encodeURIComponent(code!)}&state=${encodeURIComponent(state!)}`,
          {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Accept': 'application/json',
            },
          }
        )

        if (!response.ok) {
          throw new Error(`Failed to authenticate: ${response.status}`)
        }

        const authResponse = await response.json()
        console.log('로그인 성공:', authResponse)

        // 쿠키는 자동으로 설정됨
        // 페이지를 리로드하여 프로필을 다시 불러옴
        window.location.href = authResponse.redirectUrl || '/'
      } catch (error) {
        console.error('Auth callback error:', error)
        setError(error instanceof Error ? error.message : '로그인 실패')
        setTimeout(() => {
          router.push('/?error=login_failed')
        }, 2000)
      }
    }

    handleCallback()
  }, [router])

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-600 mb-2">❌</div>
          <p className="text-gray-900 font-medium">로그인 실패</p>
          <p className="text-sm text-gray-600 mt-2">{error}</p>
          <p className="text-sm text-gray-500 mt-4">곧 메인 페이지로 이동합니다...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-600">로그인 처리 중...</p>
      </div>
    </div>
  )
}

