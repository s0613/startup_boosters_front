# 🎯 창업 Boosters 프런트엔드 개발 TODO 리스트

**작성일:** 2025-10-26
**기준 문서:** [PRD v3.1](./prd.md)
**현재 상태:** UI 70% 완성 / API 연동 20% 완성

---

## 📊 현재 프로젝트 상태 요약

### ✅ 완료된 항목 (Production Ready)
- Google OAuth 2.0 인증 플로우
- JWT 토큰 처리 (HttpOnly 쿠키)
- 기본 채팅 인터페이스 UI
- 대화 목록/사이드바
- 메시지 버블 렌더링
- API 클라이언트 인프라 (Axios)
- TypeScript 타입 정의
- 에러 처리 및 토스트 알림
- 반응형 UI (Tailwind CSS)
- Radix UI + Shadcn/ui 컴포넌트 라이브러리

### ⚠️ 부분 구현
- 채팅 인터페이스 (mock 데이터 사용 중)
- Export 메뉴 (UI만 존재)
- Custom 서비스 선택 UI (백엔드 연동 미흡)
- Step 플로우 데이터 (로컬 데이터만)

### ❌ 미구현
- 실제 대화 영속성 (API 호출 stub)
- 백엔드로 메시지 전송
- Step-by-step AI 응답 생성
- Custom 서비스 플로우 실행
- 보고서 생성 UI
- 공유 기능 UI
- 설정/환경설정 UI

---

## 🎯 우선순위별 TODO

## Phase 1: 핵심 API 연동 (Critical Path) 🔴

### 1.1 Step Mode API 연동
- [ ] **API 클라이언트 메서드 추가** (`/lib/api/step.ts`)
  - [ ] `POST /api/step/init` - 7단계 초안 생성
  - [ ] `POST /api/step/{conversationId}/propose` - 단계별 제안
  - [ ] `POST /api/step/{conversationId}/feedback` - 피드백 전송
  - [ ] `POST /api/step/{conversationId}/finalize` - 최종 보고서 생성
  - [ ] TypeScript 타입 정의 (`StepInitRequest`, `StepFeedbackRequest`, etc.)

- [ ] **Chat Interface Step Mode 로직 구현** (`/components/chat-interface.tsx`)
  - [ ] `handleStepInit()` - 아이디어 입력 → 7단계 초안 생성 호출
  - [ ] `handleStepPropose()` - 다음 단계 제안 요청
  - [ ] `handleStepFeedback()` - 승인/수정 피드백 전송
    - [ ] `APPROVE` 버튼 클릭 핸들러
    - [ ] `REVISE` 버튼 클릭 핸들러
    - [ ] 수정 텍스트 입력 처리
  - [ ] `handleStepFinalize()` - 최종 보고서 생성 요청
  - [ ] Mock 데이터 제거 및 실제 API 응답 처리

- [ ] **Step Progress 상태 관리**
  - [ ] `currentStep` 상태 관리
  - [ ] `stepDrafts` 배열 관리 (AI 생성 초안)
  - [ ] `isApprovedMap` 단계별 승인 상태 관리
  - [ ] Step → Step 자동 진행 로직

### 1.2 Custom Mode API 연동
- [ ] **API 클라이언트 메서드 추가** (`/lib/api/custom.ts`)
  - [ ] `PATCH /api/conversations/{id}/custom/selection` - 서비스 선택
  - [ ] `POST /api/custom/{conversationId}/propose` - 첫 질문/초안
  - [ ] `POST /api/custom/{conversationId}/answer` - 모듈 진행
  - [ ] TypeScript 타입 정의

- [ ] **Service Selection Flow**
  - [ ] `ServiceSelectionCard` 컴포넌트 완성
  - [ ] 선택된 서비스 백엔드 전송
  - [ ] 선택 후 첫 질문 표시 로직

- [ ] **Custom Module Execution**
  - [ ] 모듈별 Q&A 루프 구현
  - [ ] 모듈 완료 상태 추적
  - [ ] 모듈형 보고서 병합 표시

### 1.3 Conversation & Message API 연동
- [ ] **Conversation 관리**
  - [ ] `createConversation()` 실제 API 호출로 전환
  - [ ] `getConversations()` 실제 데이터 로드
  - [ ] `deleteConversation()` 삭제 기능 연동
  - [ ] Conversation mode 선택 로직 (`STEP` / `CUSTOM` / `FREE`)

- [ ] **Message 전송**
  - [ ] `sendStepMessage()` 연동
  - [ ] `sendCustomMessage()` 연동
  - [ ] `sendFreeMessage()` 연동
  - [ ] Message history 실시간 업데이트

---

## Phase 2: 새로운 컴포넌트 개발 🟡

### 2.1 Step Mode 전용 컴포넌트
- [ ] **StepResultCard.tsx** - 단계별 AI 결과 표시
  - [ ] Markdown 렌더링 (aiResult)
  - [ ] 질문 표시 (question)
  - [ ] 승인/수정 버튼
  - [ ] 수정 입력 필드 (textarea)
  - [ ] 로딩 상태 표시

- [ ] **StepProgressBar.tsx** - 7단계 진행 상태 시각화
  - [ ] 현재 단계 하이라이트
  - [ ] 완료된 단계 체크마크
  - [ ] 단계별 제목 표시
  - [ ] 클릭 시 해당 단계로 이동 (승인된 경우)

- [ ] **IdeaInputForm.tsx** - 초기 아이디어 입력 폼
  - [ ] Textarea with validation
  - [ ] 글자 수 제한 표시
  - [ ] 예시 아이디어 제공
  - [ ] 제출 버튼 + 로딩 상태

### 2.2 Report & Export 컴포넌트
- [ ] **ReportDisplay.tsx** - 최종 보고서 표시
  - [ ] Markdown 렌더링 (react-markdown 또는 MDX)
  - [ ] 코드 블록 하이라이팅
  - [ ] 목차 자동 생성
  - [ ] 인쇄 최적화 CSS

- [ ] **ExportModal.tsx** - Export 옵션 모달
  - [ ] 포맷 선택 (PDF / Markdown / Text / JSON)
  - [ ] 다운로드 버튼
  - [ ] Presigned URL 처리
  - [ ] 다운로드 진행 상태

- [ ] **ShareModal.tsx** - 공유 기능 모달
  - [ ] 공유 링크 생성
  - [ ] 링크 복사 버튼
  - [ ] QR 코드 생성 (optional)
  - [ ] 공유 권한 설정 (읽기 전용)

### 2.3 Custom Service 컴포넌트
- [ ] **ServiceFlowContainer.tsx** - Custom 서비스 실행 컨테이너
  - [ ] 진행 중인 서비스 표시
  - [ ] 서비스별 진행률
  - [ ] 서비스 간 전환

- [ ] **ModuleResultCard.tsx** - 모듈별 결과 카드
  - [ ] BM Canvas 전용 렌더링
  - [ ] 경쟁사 분석 테이블 렌더링
  - [ ] 랜딩 페이지 코드 프리뷰
  - [ ] 아이디어 구체화 텍스트 렌더링

### 2.4 공통 UI 개선
- [ ] **LoadingSkeleton.tsx** - 로딩 스켈레톤
  - [ ] Message skeleton
  - [ ] Step card skeleton
  - [ ] Conversation list skeleton

- [ ] **ErrorBoundary.tsx** - 에러 경계 컴포넌트
  - [ ] 전역 에러 핸들링
  - [ ] 에러 로그 전송
  - [ ] 사용자 친화적 에러 메시지
  - [ ] 재시도 버튼

- [ ] **SettingsDialog.tsx** 완성
  - [ ] 언어 선택 (한국어/영어)
  - [ ] 테마 설정 (라이트/다크)
  - [ ] 알림 설정
  - [ ] 계정 정보 표시

---

## Phase 3: 데이터 관리 & 상태 최적화 🟢

### 3.1 상태 관리 개선
- [ ] **Conversation Context 추가** (optional)
  - [ ] ConversationContext.tsx
  - [ ] useConversation hook
  - [ ] 대화 전역 상태 관리

- [ ] **Step Flow State 관리**
  - [ ] `useStepFlow` custom hook
  - [ ] Step 진행 상태 캡슐화
  - [ ] Step validation 로직

- [ ] **Custom Service State 관리**
  - [ ] `useCustomService` custom hook
  - [ ] 선택된 서비스 추적
  - [ ] 서비스별 진행 상태

### 3.2 캐싱 & 최적화
- [ ] **React Query 도입** (optional, 권장)
  - [ ] Conversation 쿼리 캐싱
  - [ ] Message 무한 스크롤
  - [ ] Optimistic updates
  - [ ] 자동 refetch on focus

- [ ] **로컬 스토리지 활용**
  - [ ] 임시 저장 기능 (draft)
  - [ ] 최근 대화 캐시
  - [ ] 사용자 설정 저장

---

## Phase 4: UX/UI 개선 🔵

### 4.1 사용자 경험 개선
- [ ] **실시간 타이핑 표시**
  - [ ] SSE (Server-Sent Events) 지원
  - [ ] 스트리밍 응답 렌더링
  - [ ] 문자별 애니메이션

- [ ] **Quick Replies 개선**
  - [ ] 맞춤형 빠른 답변 제안
  - [ ] 버튼 애니메이션
  - [ ] 키보드 단축키

- [ ] **Progress Feedback**
  - [ ] Step 완료 애니메이션
  - [ ] 성공/실패 피드백
  - [ ] Confetti 효과 (최종 보고서 생성 시)

### 4.2 접근성 & 반응형
- [ ] **접근성 개선**
  - [ ] ARIA 레이블 추가
  - [ ] 키보드 네비게이션
  - [ ] 스크린 리더 지원
  - [ ] Focus 관리

- [ ] **반응형 디자인 완성**
  - [ ] 모바일 최적화 (< 768px)
  - [ ] 태블릿 레이아웃 (768px ~ 1024px)
  - [ ] 데스크톱 레이아웃 (> 1024px)
  - [ ] Touch 이벤트 최적화

### 4.3 성능 최적화
- [ ] **Code Splitting**
  - [ ] Route-based splitting
  - [ ] Component lazy loading
  - [ ] Dynamic imports for heavy components

- [ ] **번들 최적화**
  - [ ] Tree shaking 검증
  - [ ] Unused dependencies 제거
  - [ ] Image optimization (next/image)
  - [ ] Font optimization

---

## Phase 5: 테스트 & QA 🟣

### 5.1 단위 테스트
- [ ] **Component Tests** (Jest + React Testing Library)
  - [ ] chat-interface.test.tsx
  - [ ] step-card.test.tsx
  - [ ] service-selection-card.test.tsx
  - [ ] message-bubble.test.tsx

- [ ] **API Client Tests**
  - [ ] api-client.test.ts
  - [ ] Mock API 응답 테스트
  - [ ] 에러 처리 테스트

- [ ] **Hook Tests**
  - [ ] use-auth.test.ts
  - [ ] use-step-flow.test.ts (생성 후)
  - [ ] use-custom-service.test.ts (생성 후)

### 5.2 통합 테스트
- [ ] **E2E Tests** (Playwright 또는 Cypress)
  - [ ] 로그인 → Step 모드 → 보고서 생성 플로우
  - [ ] Custom 서비스 선택 → 실행 플로우
  - [ ] Export PDF/Markdown 플로우
  - [ ] 공유 기능 플로우

### 5.3 수용 기준 검증 (AC from PRD)
- [ ] ✅ 아이디어 1줄 입력 → 7단계 초안 자동 생성
- [ ] ✅ 각 단계별 승인/수정 루프 정상 동작
- [ ] ✅ 수정 시 해당 단계만 재작성
- [ ] ✅ 최종 보고서 Markdown 표시
- [ ] ✅ PDF 내보내기 성공
- [ ] ✅ Custom 서비스 선택 → 실행 → 보고서
- [ ] ✅ 모든 버튼 시나리오가 API로 동작

---

## Phase 6: DevOps & 배포 🚀

### 6.1 환경 설정
- [ ] **환경 변수 관리**
  - [ ] `.env.local` 템플릿 문서화
  - [ ] `.env.production` 설정
  - [ ] Vercel 환경 변수 등록
  - [ ] API base URL 환경별 분리

### 6.2 빌드 & 배포
- [ ] **Vercel 배포 설정**
  - [ ] Production 배포 파이프라인
  - [ ] Preview 배포 (PR별)
  - [ ] 환경 변수 설정
  - [ ] Domain 연결

- [ ] **CI/CD**
  - [ ] GitHub Actions 워크플로우
  - [ ] 빌드 검증
  - [ ] 테스트 자동 실행
  - [ ] 린트 검사

### 6.3 모니터링 & 분석
- [ ] **에러 추적**
  - [ ] Sentry 통합 (optional)
  - [ ] 에러 로그 수집
  - [ ] 사용자 피드백 수집

- [ ] **분석 도구**
  - [ ] Vercel Analytics 활성화
  - [ ] Google Analytics (optional)
  - [ ] 사용자 행동 추적

---

## 📝 API 엔드포인트 체크리스트

### Step Mode API
- [ ] `POST /api/step/init` - Request/Response 검증
- [ ] `POST /api/step/{conversationId}/propose` - Request/Response 검증
- [ ] `POST /api/step/{conversationId}/feedback` - Request/Response 검증
- [ ] `POST /api/step/{conversationId}/finalize` - Request/Response 검증

### Custom Mode API
- [ ] `PATCH /api/conversations/{id}/custom/selection` - Request/Response 검증
- [ ] `POST /api/custom/{conversationId}/propose` - Request/Response 검증
- [ ] `POST /api/custom/{conversationId}/answer` - Request/Response 검증

### 공통 API
- [ ] `POST /api/conversations/{id}/messages` - 자유 대화
- [ ] `POST /api/export` - Export 요청
- [ ] `POST /api/share` - 공유 링크 생성
- [ ] `GET /api/shared/{shareId}` - 공유 콘텐츠 조회

---

## 🔧 기술 부채 & 개선 사항

### 리팩토링 필요
- [ ] `chat-interface.tsx` 분리 (670줄 → 모듈화)
  - [ ] StepModeContainer
  - [ ] CustomModeContainer
  - [ ] FreeModeContainer
- [ ] API 클라이언트 타입 정확도 개선
- [ ] 에러 처리 표준화
- [ ] 로딩 상태 표준화

### 의존성 관리
- [ ] Unused dependencies 제거
- [ ] Dependency 버전 업데이트 전략
- [ ] Bundle size 모니터링

### 문서화
- [ ] 컴포넌트 Storybook (optional)
- [ ] API 클라이언트 사용 가이드
- [ ] 개발 환경 설정 가이드
- [ ] 배포 가이드

---

## 📅 개발 일정 제안

**Week 1-2: Phase 1 (핵심 API 연동)**
- Step Mode API 완전 연동
- Custom Mode API 완전 연동
- Mock 데이터 제거

**Week 3: Phase 2 (새 컴포넌트 개발)**
- Step 전용 컴포넌트
- Report & Export 컴포넌트
- Custom Service 컴포넌트

**Week 4: Phase 3 (상태 관리 최적화)**
- React Query 도입
- Custom hooks 정리
- 성능 최적화

**Week 5: Phase 4 (UX/UI 개선)**
- 실시간 타이핑
- 접근성 개선
- 반응형 완성

**Week 6: Phase 5 (테스트 & QA)**
- 단위 테스트 작성
- E2E 테스트 작성
- AC 검증

**Week 7: Phase 6 (배포 & 모니터링)**
- Vercel 배포
- CI/CD 설정
- 모니터링 도구 통합

---

## ✅ 완료 기준 (Definition of Done)

각 TODO 항목은 다음 조건을 만족해야 완료로 간주:
- [ ] 코드 작성 완료
- [ ] TypeScript 타입 에러 없음
- [ ] ESLint 경고 없음
- [ ] 단위 테스트 작성 (해당되는 경우)
- [ ] 코드 리뷰 완료
- [ ] 로컬 테스트 통과
- [ ] PR 머지

---

## 🎯 즉시 시작 가능한 작업 (Quick Wins)

1. **API 클라이언트 메서드 추가** (`/lib/api/step.ts`, `/lib/api/custom.ts`)
   - 백엔드 API 스펙 확정되면 즉시 작성 가능
   - TypeScript 타입 정의 동시 작성

2. **StepResultCard 컴포넌트**
   - 독립적으로 개발 가능
   - Mock 데이터로 UI 먼저 완성

3. **ReportDisplay 컴포넌트**
   - Markdown 렌더링 라이브러리 선택 및 구현
   - 샘플 Markdown으로 스타일링

4. **환경 변수 정리**
   - `.env.example` 파일 생성
   - README에 환경 변수 문서화

---

**마지막 업데이트:** 2025-10-26
**다음 리뷰:** Phase 1 완료 후
