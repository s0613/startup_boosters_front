// 내보내기 API

import { post } from '@/lib/api-client'
import { ExportRequest, ExportResponse, ExportFormat } from '@/types/api'

/**
 * 4.1 보고서 내보내기
 * @param request 내보내기 요청 데이터
 * @returns Presigned URL 및 파일 정보
 */
export async function exportReport(request: ExportRequest): Promise<ExportResponse> {
  return post<ExportResponse>('/api/export', request)
}

/**
 * 보고서 내보내기 헬퍼 함수
 * @param conversationId 대화 ID
 * @param format 내보내기 포맷 (PDF, MARKDOWN, TXT, JSON)
 * @returns Presigned URL 및 파일 정보
 */
export async function exportReportByFormat(
  conversationId: number,
  format: ExportFormat
): Promise<ExportResponse> {
  return exportReport({ conversationId, format })
}

/**
 * PDF 다운로드 헬퍼 함수
 * 새 탭에서 PDF를 열거나 다운로드합니다.
 * @param conversationId 대화 ID
 * @returns void
 */
export async function downloadPDF(conversationId: number): Promise<void> {
  const { url } = await exportReportByFormat(conversationId, 'PDF')
  window.open(url, '_blank')
}

/**
 * Markdown 다운로드 헬퍼 함수
 * @param conversationId 대화 ID
 * @returns void
 */
export async function downloadMarkdown(conversationId: number): Promise<void> {
  const { url } = await exportReportByFormat(conversationId, 'MARKDOWN')
  window.open(url, '_blank')
}

/**
 * 텍스트 다운로드 헬퍼 함수
 * @param conversationId 대화 ID
 * @returns void
 */
export async function downloadText(conversationId: number): Promise<void> {
  const { url } = await exportReportByFormat(conversationId, 'TXT')
  window.open(url, '_blank')
}

/**
 * JSON 다운로드 헬퍼 함수
 * @param conversationId 대화 ID
 * @returns void
 */
export async function downloadJSON(conversationId: number): Promise<void> {
  const { url } = await exportReportByFormat(conversationId, 'JSON')
  window.open(url, '_blank')
}
