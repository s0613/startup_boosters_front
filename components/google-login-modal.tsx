"use client"

import { Button } from "@/components/ui/button"
import { startGoogleLogin } from '@/lib/api/auth'

export function GoogleLoginModal() {
  const handleGoogleLogin = async () => {
    try {
      // 백엔드 API를 호출하여 Google OAuth URL 가져오기
      const data = await startGoogleLogin()

      // Google 인증 페이지로 리다이렉트
      if (data.authorizationUrl) {
        // 프론트엔드로 백엔드 콜백을 프록시하도록 설정되어 있다면
        window.location.href = data.authorizationUrl
        
        // 만약 백엔드가 직접 호출된다면, 팝업을 사용하거나
        // 백엔드 설정에서 프론트엔드로 리디렉트하도록 설정해야 합니다
      } else {
        throw new Error('authorizationUrl이 없습니다.')
      }
    } catch (error) {
      console.error('Google 로그인 오류:', error)
      const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류'
      
      alert(`구글 로그인에 실패했습니다.\n${errorMessage}`)
    }
  }

  return (
    <Button 
      onClick={handleGoogleLogin} 
      variant="outline"
      className="w-full gap-3 border-gray-300 hover:bg-gray-50 transition-all duration-200"
      style={{
        backgroundColor: 'white',
        color: '#3c4043',
        fontFamily: 'Roboto, sans-serif',
        fontSize: '14px',
        fontWeight: 500,
        height: '50px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      }}
    >
      {/* Google 공식 로고 SVG */}
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path 
          fill="#4285F4" 
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path 
          fill="#34A853" 
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path 
          fill="#FBBC05" 
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path 
          fill="#EA4335" 
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span style={{ color: '#3c4043' }}>Google로 계속하기</span>
    </Button>
  )
}

