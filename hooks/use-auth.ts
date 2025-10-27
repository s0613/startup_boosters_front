'use client'

import { useState, useEffect } from 'react'
import { getProfile, logout as apiLogout } from '@/lib/api'
import type { UserProfile } from '@/types/api'
import { ApiException } from '@/lib/api-client'

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 프로필 로드
  const loadProfile = async () => {
    try {
      setLoading(true)
      setError(null)
      const profile = await getProfile()
      setUser(profile)
    } catch (err) {
      if (err instanceof ApiException) {
        // 401 에러는 로그인 안 된 상태이므로 에러로 처리하지 않음
        if (err.status === 401) {
          setUser(null)
          setError(null)
        } else {
          setError(err.message)
        }
      } else {
        setError('프로필을 불러오는데 실패했습니다.')
      }
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  // 로그아웃
  const logout = async () => {
    try {
      await apiLogout()
      setUser(null)
      setError(null)
    } catch (err) {
      console.error('로그아웃 실패:', err)
      // 로그아웃 실패해도 UI상 로그아웃 처리
      setUser(null)
    }
  }

  // 컴포넌트 마운트 시 프로필 로드
  useEffect(() => {
    loadProfile()
  }, [])

  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    refetch: loadProfile,
    logout,
  }
}
