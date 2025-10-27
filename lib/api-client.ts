// API 클라이언트 유틸리티

import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import { ApiError } from '@/types/api'

// 환경별 Base URL
// 프론트엔드에서 직접 백엔드를 호출하지 않고 Next.js API route를 통해 호출
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

/**
 * API 에러 클래스
 */
export class ApiException extends Error {
  constructor(
    public status: number,
    public error: string,
    message: string,
    public path: string
  ) {
    super(message)
    this.name = 'ApiException'
  }
}

/**
 * API 요청 옵션
 */
interface ApiRequestOptions extends AxiosRequestConfig {
  requireAuth?: boolean
}

// Axios 인스턴스 생성
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // JWT 쿠키 전송
  headers: {
    'Content-Type': 'application/json',
  },
})

// 응답 인터셉터
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response) {
      // 서버 에러 응답 처리
      const apiError = error.response.data as ApiError
      throw new ApiException(
        apiError.status || error.response.status,
        apiError.error || error.response.statusText,
        apiError.message || 'An error occurred',
        apiError.path || error.config?.url || ''
      )
    } else if (error.request) {
      // 요청은 보냈지만 응답을 받지 못함
      throw new ApiException(0, 'Network Error', error.message, '')
    } else {
      // 요청 설정 중 에러
      throw new ApiException(0, 'Unknown Error', 'An unknown error occurred', '')
    }
  }
)

/**
 * 공통 API 요청 함수
 */
export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  try {
    const { requireAuth = true, ...restOptions } = options

    const response = await axiosInstance({
      url: endpoint,
      ...restOptions,
    })

    // 204 No Content인 경우 undefined 반환
    if (response.status === 204) {
      return undefined as T
    }

    return response.data as T
  } catch (error) {
    // ApiException은 그대로 throw
    if (error instanceof ApiException) {
      throw error
    }

    // 기타 에러 처리
    if (error instanceof Error) {
      throw new ApiException(0, 'Network Error', error.message, endpoint)
    }

    throw new ApiException(0, 'Unknown Error', 'An unknown error occurred', endpoint)
  }
}

/**
 * GET 요청
 */
export async function get<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'GET' })
}

/**
 * POST 요청
 */
export async function post<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'POST',
    data,
  })
}

/**
 * PUT 요청
 */
export async function put<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'PUT',
    data,
  })
}

/**
 * DELETE 요청
 */
export async function del<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'DELETE' })
}

/**
 * PATCH 요청
 */
export async function patch<T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'PATCH',
    data,
  })
}
