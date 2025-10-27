import { NextResponse } from 'next/server'

// Google OAuth 콜백은 프론트엔드 페이지로 리다이렉트
export async function GET(request: Request) {
  const url = new URL(request.url)
  return NextResponse.redirect(new URL('/auth/callback' + url.search, request.url))
}
