import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// 프로필 조회 API 프록시
export async function GET(request: Request) {
  try {
    const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
    
    // 쿠키 가져오기
    const cookieStore = await cookies()
    const cookieHeader = cookieStore.toString()
    
    // 백엔드에 요청 (쿠키 포함)
    const response = await fetch(`${backendBaseUrl}/api/auth/profile`, {
      method: 'GET',
      headers: {
        'Cookie': cookieHeader,
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch profile' },
        { status: response.status }
      )
    }

    const data = await response.json()
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('Profile fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}

