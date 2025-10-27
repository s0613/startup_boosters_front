import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Google OAuth 시작 API 프록시
export async function POST() {
  try {
    const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
    
    // 백엔드에 요청
    const response = await fetch(`${backendBaseUrl}/api/auth/google`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to start Google auth' },
        { status: response.status }
      )
    }

    const data = await response.json()
    
    // 백엔드가 Set-Cookie로 state를 설정한 경우 Next.js 응답으로 전달
    const nextResponse = NextResponse.json(data)
    
    if (response.headers.get('set-cookie')) {
      const setCookieHeader = response.headers.get('set-cookie')!
      // 간단하게 전달 (복잡한 파싱은 필요 없음)
      nextResponse.headers.set('set-cookie', setCookieHeader)
    }
    
    return nextResponse
  } catch (error) {
    console.error('Google auth start error:', error)
    return NextResponse.json(
      { error: 'Failed to start Google auth' },
      { status: 500 }
    )
  }
}
