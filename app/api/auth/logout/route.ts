import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// 로그아웃 API 프록시
export async function POST() {
  try {
    const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
    
    // 쿠키 가져오기
    const cookieStore = await cookies()
    const cookieHeader = cookieStore.toString()
    
    // 백엔드에 요청
    const response = await fetch(`${backendBaseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: {
        'Cookie': cookieHeader,
      },
    })

    // 응답 생성
    const nextResponse = NextResponse.json({ success: true }, { status: response.status })
    
    // 쿠키 삭제 (백엔드가 Set-Cookie로 쿠키를 삭제한 경우)
    if (response.headers.get('set-cookie')) {
      const setCookieHeader = response.headers.get('set-cookie')
      if (setCookieHeader) {
        // Set-Cookie 헤더 파싱하여 쿠키 삭제
        const cookies = setCookieHeader.split(',').map(s => s.trim())
        for (const cookieString of cookies) {
          const [nameValue] = cookieString.split(';')
          const [name] = nameValue.split('=')
          nextResponse.cookies.delete(name.trim())
        }
      }
    }
    
    return nextResponse
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Failed to logout' },
      { status: 500 }
    )
  }
}

