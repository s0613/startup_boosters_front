# PRD (Product Requirements Document)

## AI 기반 창업 아이디어 분석 및 랜딩 페이지 생성 통합 플랫폼

---

## 1. 문서 정보

| 항목          | 내용                                                                           |
| ------------- | ------------------------------------------------------------------------------ |
| **문서명**    | 창업 Boosters & Landing Page Builder - Unified PRD                             |
| **버전**      | 2.0 (통합)                                                                     |
| **작성일**    | 2025-10-26                                                                     |
| **문서 목적** | 창업 아이디어 분석과 랜딩 페이지 생성을 통합한 엔드투엔드 플랫폼 요구사항 정의 |
| **대상 독자** | 개발팀, 제품팀, 디자인팀, 경영진                                               |
| **기반 문서** | 창업 Boosters PRD v3.1 + Landing Page Builder PRD v1.0                         |

---

## 2. 제품 개요

### 2.1 제품 비전

"아이디어 한 줄에서 시작해 30분 만에 사업 분석 보고서와 실제 배포 가능한 랜딩 페이지를 얻는 올인원 창업 플랫폼"

### 2.2 통합 가치 제안

**기존 두 제품의 시너지:**

```
[창업 Boosters]           [Landing Page Builder]
아이디어 → 전략           전략 → 실행
     │                         │
     └─────────┬───────────────┘
               ▼
        통합 플랫폼
    아이디어 → 전략 → 실행 → 배포
    (30분 내 완성)
```

**핵심 플로우:**

1. 사용자가 아이디어 한 줄 입력
2. AI가 7단계 사업 분석 수행 (창업 Boosters)
3. 분석 결과를 기반으로 랜딩 페이지 자동 생성 (Landing Page Builder)
4. 실시간 수정 및 원클릭 배포
5. 최종 결과물: 사업계획서(PDF) + 배포된 웹사이트(URL)

### 2.3 타겟 사용자 (통합)

| 페르소나            | 기존 니즈              | 통합 후 혜택                               |
| ------------------- | ---------------------- | ------------------------------------------ |
| **예비 창업자**     | 사업계획서 작성 어려움 | 아이디어 → 보고서 → 랜딩페이지 자동 생성   |
| **스타트업 창업자** | MVP 빠른 검증 필요     | 분석 + 실제 작동하는 웹사이트 30분 내 확보 |
| **마케터**          | 캠페인용 LP 필요       | 전략 문서화 + 즉시 배포 가능한 페이지      |
| **비개발자 사업가** | 기술 장벽              | 코딩 없이 전략부터 실행까지 완결           |

### 2.4 차별화 포인트

| 경쟁 제품        | 제공 범위   | 우리 제품                              |
| ---------------- | ----------- | -------------------------------------- |
| Lean Canvas 도구 | 전략만      | ✓ 전략 + 실행물                        |
| v0, Webflow      | 랜딩만      | ✓ 사업 맥락이 반영된 랜딩              |
| 컨설팅           | 전략 보고서 | ✓ 보고서 + 즉시 테스트 가능한 웹사이트 |
| 종합             | 분절된 경험 | ✓ 아이디어→배포 완전 자동화            |

---

## 3. 시스템 아키텍처

### 3.1 전체 구조

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js 15)                    │
│  ┌─────────────────┐         ┌─────────────────┐           │
│  │ 창업 분석 UI     │         │ 랜딩 빌더 UI     │           │
│  │ - Step Chat      │◄────────┤ - Editor        │           │
│  │ - Report View   │  Context │ - Preview       │           │
│  └─────────────────┘  Sharing └─────────────────┘           │
└────────────────┬────────────────────────┬───────────────────┘
                 │                        │
        ┌────────┴────────────────────────┴────────┐
        │       Backend (Spring Boot 3.3)          │
        │  ┌─────────────┐    ┌─────────────┐     │
        │  │ Boosters    │    │ Landing     │     │
        │  │ Service     │◄───┤ Service     │     │
        │  │ (7 Steps)   │    │ (Generate)  │     │
        │  └─────────────┘    └─────────────┘     │
        │            │              │              │
        │  ┌─────────▼──────────────▼────────┐    │
        │  │   AI Provider Router             │    │
        │  │   (Claude/OpenAI/Perplexity)     │    │
        │  └──────────────────────────────────┘    │
        └──────────────┬──────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │  Shared Infrastructure       │
        │  - MariaDB (사업 데이터)      │
        │  - PostgreSQL (코드/프로젝트) │
        │  - Redis (캐시/세션)          │
        │  - S3 (PDF/코드 아카이브)     │
        │  - Docker (Preview 환경)      │
        └─────────────────────────────┘
```

### 3.2 모듈 간 데이터 흐름

```
Step 1: 아이디어 입력
└─> 창업 Boosters 시작

Step 2-8: AI 7단계 분석
├─> 각 단계별 승인/수정
├─> 최종 보고서 생성
└─> Context 추출
    ├─> 타깃 고객
    ├─> 가치 제안
    ├─> 주요 메시지
    └─> 브랜딩 힌트

Step 9: 랜딩 페이지 생성 (자동/선택)
├─> Context를 Landing Builder에 전달
├─> AI가 사업 맥락 반영한 랜딩 생성
│   - Hero: 가치 제안 자동 반영
│   - Features: 7단계 분석 요약
│   - CTA: 타깃에 맞춘 문구
└─> 실시간 프리뷰 제공

Step 10: 수정 및 배포
├─> 사용자 프롬프트로 수정
└─> Vercel/Netlify 배포

최종 결과물:
├─> 사업계획서 PDF (다운로드)
└─> 배포된 랜딩 URL (공유 가능)
```

---

## 4. 핵심 기능 요구사항

### 4.1 Phase 1: 창업 아이디어 분석 (Boosters)

#### 4.1.1 Adaptive Step-by-Step (7단계)

**기능 설명**
사용자가 아이디어 한 줄만 입력하면 AI가 7단계 초안을 자동 생성하고, 각 단계별 승인/수정 루프로 완성

**User Story**

```
AS A 예비 창업자
I WANT TO "직장인 취미 기반 친구 만들기 앱" 입력
SO THAT 30분 내에 완성된 사업 분석 보고서를 받을 수 있다
```

**7단계 구조**

| 단계   | 목표                      | AI Provider              | 출력 형식               |
| ------ | ------------------------- | ------------------------ | ----------------------- |
| Step 1 | 아이디어 이해 & 업종 추정 | OpenAI GPT-4o-mini       | 핵심 키워드, 업종 분류  |
| Step 2 | 문제 정의                 | GPT-4o-mini → Claude 3.5 | 고객 Pain Point 3-5개   |
| Step 3 | 타깃 고객                 | GPT-4o-mini → Claude 3.5 | Persona, JTBD 문장      |
| Step 4 | 가치 제안                 | Claude 3.5 Sonnet        | UVP, 핵심 메시지        |
| Step 5 | 경쟁 우위                 | Perplexity → GPT-4o      | 경쟁사 3-5개, 차별점 표 |
| Step 6 | 수익 모델                 | GPT-4o                   | 수익원, 가격 전략 표    |
| Step 7 | 도전 과제                 | GPT-4o-mini → Claude 3.5 | 리스크 3-5개, 대응 방안 |

**상세 요구사항**

| ID     | 요구사항                                  | 우선순위 | 검증 기준           |
| ------ | ----------------------------------------- | -------- | ------------------- |
| BS-001 | 아이디어 1줄 입력 후 7단계 초안 자동 생성 | P0       | 30초 이내 완료      |
| BS-002 | 각 단계별 "이해한 내용 맞나요?" UI 제공   | P0       | YES/NO/수정 버튼    |
| BS-003 | 수정 시 해당 단계만 재생성 (전체 X)       | P0       | 10초 이내 업데이트  |
| BS-004 | 이전 단계 참조한 맥락 유지                | P0       | 단계 간 일관성 체크 |
| BS-005 | 실시간 스트리밍 응답 (SSE)                | P1       | 타이핑 효과 표시    |
| BS-006 | 단계별 진행률 표시 (1/7 → 7/7)            | P0       | Progress bar        |
| BS-007 | 중간 저장 및 이어하기                     | P1       | 24시간 내 복구      |

**API 엔드포인트**

```yaml
POST /api/step/init
  Request:
    conversationId: uuid (optional, 신규는 생성)
    idea: string (required, 1-500자)
  Response:
    conversationId: uuid
    steps: array[7]
      - index: int
      - title: string
      - aiResult: markdown
      - question: string
      - provider: string (예: "gpt-4o-mini")
    nextStep: int

POST /api/step/{conversationId}/propose
  Request:
    stepIndex: int (1-7)
  Response:
    aiMessage:
      content: string
      quickReplies: ["네", "아니오", "수정하기"]
    stepDraft:
      index: int
      aiResult: markdown
    nextAction: "confirm"

POST /api/step/{conversationId}/feedback
  Request:
    stepIndex: int
    verdict: enum (APPROVE|REVISE)
    feedbackText: string (optional)
  Response:
    stepDraftUpdated:
      index: int
      aiResult: markdown (업데이트됨)
    nextStep: int
    done: boolean

POST /api/step/{conversationId}/finalize
  Response:
    reportId: uuid
    markdown: string (전체 보고서)
    pdfJobId: uuid (비동기 생성)
    landingContext: object (랜딩 생성용)
      - targetAudience: string
      - valueProposition: string
      - keyMessages: array
      - tone: string
```

#### 4.1.2 맞춤형 모듈 (Custom)

**기능 설명**
사용자가 필요한 모듈만 선택해서 실행 (부분 분석)

**지원 모듈**

| 모듈            | 설명                   | AI Provider         | 독립 실행 가능   |
| --------------- | ---------------------- | ------------------- | ---------------- |
| 아이디어 구체화 | 모호한 아이디어 명확화 | GPT-4o-mini         | ✓                |
| 경쟁사 분석     | 심층 경쟁 리서치       | Perplexity          | ✓                |
| BM 캔버스       | 비즈니스 모델 9블록    | Perplexity → GPT-4o | ✓                |
| 랜딩 페이지     | 코드 생성              | Claude Code         | ✓ (Phase 2 통합) |

**API 엔드포인트**

```yaml
PATCH /api/conversations/{id}/custom/selection
  Request:
    selectedServices: array ["competitor", "bm_canvas"]
  Response:
    modulesQueue: array
    firstModule: string

POST /api/custom/{conversationId}/propose
  Request:
    moduleId: string
  Response:
    aiMessage:
      content: string
      inputFields: array (질문 폼)

POST /api/custom/{conversationId}/answer
  Request:
    moduleId: string
    answers: object
  Response:
    moduleResult: markdown
    nextModule: string (or null)
    done: boolean
```

### 4.2 Phase 2: 랜딩 페이지 생성 (통합)

#### 4.2.1 컨텍스트 기반 자동 생성

**기능 설명**
7단계 분석 완료 후 자동으로 사업 맥락이 반영된 랜딩 페이지 초안 생성

**User Story**

```
AS A 사용자
I WANT TO 7단계 분석 완료 후 "랜딩 페이지 생성" 버튼 클릭
SO THAT 내 사업 내용이 반영된 웹사이트를 즉시 확인할 수 있다
```

**상세 요구사항**

| ID     | 요구사항                                | 우선순위 | 검증 기준             |
| ------ | --------------------------------------- | -------- | --------------------- |
| LP-001 | Boosters 완료 시 자동 랜딩 생성 제안    | P0       | 모달/배너 표시        |
| LP-002 | 7단계 분석 데이터 → 랜딩 섹션 매핑      | P0       | 맥락 일치도 > 90%     |
| LP-003 | 완전한 Next.js 프로젝트 생성 (파일 20+) | P0       | npm install 성공      |
| LP-004 | 생성 시간 60초 이내 (코드 완료 기준)    | P0       | 90% 케이스 달성       |
| LP-005 | 타입 에러 0개 (TypeScript strict)       | P0       | tsc --noEmit 통과     |
| LP-006 | 반응형 디자인 자동 적용                 | P0       | Mobile/Desktop 테스트 |

**컨텍스트 매핑 규칙**

```yaml
Boosters 데이터 → 랜딩 섹션:

Hero Section:
  - Headline: Step 4 가치 제안 (UVP)
  - Subheadline: Step 2 문제 정의 요약
  - CTA Button: Step 3 타깃 고객 액션 (예: "지금 시작하기")

Problem Section:
  - Content: Step 2 Pain Points 리스트
  - Visual: 아이콘 또는 일러스트 자동 선택

Solution/Features:
  - Content: Step 4 핵심 메시지 3-5개
  - Layout: 카드 그리드

Social Proof:
  - Content: Step 5 경쟁 우위 기반 신뢰 요소
  - Placeholder: 고객 리뷰 템플릿

Pricing:
  - Content: Step 6 수익 모델 → 가격표
  - Layout: 3단계 (Basic/Pro/Enterprise)

FAQ:
  - Content: Step 7 도전 과제 → FAQ 형식 변환

Footer:
  - 기본 정보 + Report PDF 다운로드 링크
```

**AI 프롬프트 전략**

```
System Prompt (Claude Code):
"""
You are an expert Next.js developer creating a landing page for a startup.

CONTEXT FROM BUSINESS ANALYSIS:
- Idea: {{idea}}
- Target Audience: {{targetAudience}}
- Value Proposition: {{uvp}}
- Key Messages: {{keyMessages}}
- Competitive Advantage: {{advantage}}
- Pricing Model: {{pricing}}

REQUIREMENTS:
1. Generate a COMPLETE Next.js 14 project (App Router)
2. Use the business context to populate ALL sections
3. Tone: {{tone}} (professional/friendly/bold)
4. Design: Modern, Tailwind CSS 4.0
5. Optimize for conversion (clear CTAs)

OUTPUT FORMAT: (JSON)
{
  "files": [
    {"path": "app/page.tsx", "content": "..."},
    {"path": "components/Hero.tsx", "content": "..."},
    ...
  ],
  "dependencies": {...},
  "designNotes": "..."
}
"""

User Prompt Enhancement:
- 원본: "랜딩 페이지 생성"
- 증강: "Create a landing page for '{{idea}}' targeting {{targetAudience}}.
         Highlight the value proposition: '{{uvp}}'.
         Include sections: Hero, Problem, Solution, Pricing, FAQ.
         Use {{tone}} tone. Optimize for conversion."
```

#### 4.2.2 실시간 프리뷰 및 수정

**기능 설명**
생성된 랜딩 페이지를 즉시 실행 가능한 환경에서 미리보기하고 AI로 수정

**상세 요구사항**

| ID     | 요구사항                                   | 우선순위 | 검증 기준              |
| ------ | ------------------------------------------ | -------- | ---------------------- |
| LP-101 | Docker 기반 Next.js dev 서버 시작          | P0       | 3초 이내 시작          |
| LP-102 | iframe 프리뷰 + 독립 탭 열기               | P0       | 양쪽 정상 작동         |
| LP-103 | 반응형 뷰포트 전환 (Desktop/Tablet/Mobile) | P0       | 버튼 클릭 시 전환      |
| LP-104 | AI 수정 프롬프트 입력 (채팅 UI)            | P0       | "헤더 색상 변경" 등    |
| LP-105 | 수정 반영 시간 10초 이내                   | P0       | Hot Module Replacement |
| LP-106 | Undo/Redo 최대 10 steps                    | P1       | Git commit 기반        |
| LP-107 | 코드 에디터 (Monaco) 통합                  | P1       | 직접 편집 가능         |

**Preview 아키텍처**

```yaml
Preview System:

Container Pool:
  - 각 프로젝트당 독립 Docker 컨테이너
  - Base image: node:20-alpine
  - 리소스: 512MB RAM, 0.5 vCPU
  - TTL: 30분 비활성 시 자동 종료

URL Structure:
  - Format: https://{projectId}.preview.app
  - Routing: Nginx reverse proxy
  - SSL: Let's Encrypt (자동)

Hot Reload:
  - File watcher: chokidar
  - Next.js Fast Refresh 활성화
  - WebSocket notification → Frontend

Modification Flow:
  User Input: "헤더를 더 크게"
  → AI identifies affected files: ["components/Header.tsx"]
  → Generate modified code
  → Write to file system
  → Fast Refresh triggers
  → Frontend receives WebSocket → Auto-reload preview
```

#### 4.2.3 배포 및 공유

**기능 설명**
완성된 랜딩 페이지를 Vercel/Netlify에 원클릭 배포 + 사업계획서 통합 공유

**상세 요구사항**

| ID     | 요구사항                  | 우선순위 | 검증 기준             |
| ------ | ------------------------- | -------- | --------------------- |
| LP-201 | Vercel 배포 (OAuth 연동)  | P0       | 배포 URL 생성 확인    |
| LP-202 | Netlify 배포 지원         | P1       | 동일                  |
| LP-203 | GitHub 저장소 자동 생성   | P0       | Public/Private 선택   |
| LP-204 | 배포 상태 실시간 추적     | P0       | 빌드 로그 스트리밍    |
| LP-205 | 통합 공유 페이지 생성     | P0       | Report PDF + 배포 URL |
| LP-206 | 커스텀 도메인 연결 가이드 | P2       | DNS 설정 문서         |

**통합 공유 페이지**

```
Public Share URL: https://app.com/share/{shareId}

┌──────────────────────────────────────────┐
│  🚀 [아이디어명] 프로젝트                  │
│                                           │
│  📄 사업 분석 보고서                       │
│     [PDF 다운로드]                        │
│                                           │
│  🌐 랜딩 페이지                           │
│     [사이트 방문] https://my-idea.app    │
│                                           │
│  📊 주요 지표                             │
│     - 타깃: 20-30대 직장인                │
│     - 시장 규모: 1조원                    │
│     - 수익 모델: SaaS 구독                │
│                                           │
│  ⏱️ 생성일: 2025-10-26                   │
└──────────────────────────────────────────┘
```

### 4.3 통합 워크플로우 (End-to-End)

#### 4.3.1 표준 플로우

```
Step 1: 로그인 (Google OAuth)
  ↓
Step 2: 아이디어 입력
  Input: "직장인 취미 친구 만들기 앱"
  ↓
Step 3: Boosters 7단계 분석 (15분)
  ├─ Step 1: 아이디어 이해 ✓
  ├─ Step 2: 문제 정의 ✓ (수정 1회)
  ├─ Step 3: 타깃 고객 ✓
  ├─ Step 4: 가치 제안 ✓
  ├─ Step 5: 경쟁 우위 ✓ (수정 1회)
  ├─ Step 6: 수익 모델 ✓
  └─ Step 7: 도전 과제 ✓
  ↓
Step 4: 보고서 생성
  Output: Markdown + PDF (자동 생성 중...)
  ↓
Step 5: 랜딩 페이지 생성 제안 (모달)
  "이 분석 결과로 랜딩 페이지를 만들까요?"
  [네, 만들기] [나중에]
  ↓
Step 6: 랜딩 생성 진행 (5분)
  ├─ AI 코드 생성 (Claude Code)
  ├─ 프로젝트 구조 생성 (20+ files)
  ├─ 의존성 설치 (npm install)
  └─ 빌드 검증 (next build)
  ↓
Step 7: 프리뷰 확인
  3-Panel Layout: 파일트리 | 코드 | 프리뷰
  ↓
Step 8: AI 수정 (선택)
  User: "헤더를 더 임팩트 있게"
  → AI 수정 → Hot reload
  ↓
Step 9: 배포
  [Vercel에 배포하기] 클릭
  → GitHub repo 생성
  → Vercel 연동
  → 빌드 & 배포 (2분)
  ↓
Step 10: 최종 결과물
  ✓ 사업계획서 PDF: [다운로드]
  ✓ 배포 URL: https://my-startup.vercel.app
  ✓ 공유 링크: https://app.com/share/abc123
```

#### 4.3.2 빠른 MVP 플로우 (15분)

```
사용자: "빠르게 랜딩만 만들고 싶어요"
  ↓
Option 1: 간소화된 3단계 분석
  - 아이디어 + 타깃 + 가치제안만 입력
  - 즉시 랜딩 생성

Option 2: 템플릿 + 커스터마이징
  - 업종별 템플릿 선택
  - AI가 맞춤화
```

---

## 5. 데이터 모델

### 5.1 통합 ERD

```mermaid
erDiagram
    USER ||--o{ CONVERSATION : creates
    USER ||--o{ LANDING_PROJECT : owns

    USER {
        uuid id PK
        string email
        string name
        string avatar_url
        json oauth_tokens
        timestamp created_at
    }

    CONVERSATION ||--|{ MESSAGE : has
    CONVERSATION ||--o| REPORT : generates
    CONVERSATION ||--o{ LANDING_PROJECT : spawns

    CONVERSATION {
        uuid id PK
        uuid user_id FK
        enum mode "STEP|CUSTOM|FREE"
        int current_step
        json step_answers
        json auto_generated_steps
        json is_approved_map
        json custom_answers
        json selected_services
        json landing_context
        timestamp created_at
        timestamp updated_at
    }

    MESSAGE {
        uuid id PK
        uuid conversation_id FK
        enum role "USER|ASSISTANT"
        text content
        json quick_replies
        boolean show_service_selection
        timestamp created_at
    }

    REPORT {
        uuid id PK
        uuid conversation_id FK
        enum type "STEP_REPORT|CUSTOM_REPORT"
        text content_markdown
        string pdf_url
        json export_metadata
        timestamp created_at
    }

    LANDING_PROJECT ||--|{ PROJECT_VERSION : has
    LANDING_PROJECT ||--o{ DEPLOYMENT : has

    LANDING_PROJECT {
        uuid id PK
        uuid user_id FK
        uuid conversation_id FK
        string name
        string framework
        string git_repo_url
        json business_context
        enum status
        timestamp created_at
    }

    PROJECT_VERSION {
        uuid id PK
        uuid project_id FK
        int version_number
        string commit_hash
        text modification_prompt
        json code_snapshot
        timestamp created_at
    }

    DEPLOYMENT {
        uuid id PK
        uuid project_id FK
        string platform
        string deployment_url
        enum status
        text build_log
        timestamp deployed_at
    }
```

### 5.2 핵심 필드 설명

#### CONVERSATION.landing_context (JSON)

```json
{
  "targetAudience": "20-30대 직장인, 취미 활동에 관심 많으나 친구 사귀기 어려움",
  "valueProposition": "취미 기반으로 부담 없이 친구를 만나는 플랫폼",
  "keyMessages": [
    "당신의 취미에 딱 맞는 친구 찾기",
    "가벼운 모임부터 시작",
    "검증된 회원만 참여"
  ],
  "tone": "friendly",
  "industryGuess": "social_networking",
  "competitiveAdvantage": "취미 매칭 알고리즘, 안전한 오프라인 모임 지원",
  "pricing": {
    "model": "freemium",
    "tiers": ["무료 (월 3회)", "프리미엄 (무제한)"]
  }
}
```

#### LANDING_PROJECT.business_context (JSON)

```json
{
  "sourceConversationId": "uuid",
  "step1_idea": "...",
  "step2_problem": "...",
  "step3_target": "...",
  "step4_value": "...",
  "step5_advantage": "...",
  "step6_revenue": "...",
  "step7_challenges": "...",
  "reportPdfUrl": "https://s3.../report.pdf"
}
```

---

## 6. API 설계 (통합)

### 6.1 인증

```yaml
POST /api/auth/google
  Request: { code: string }
  Response:
    Set-Cookie: jwt_token (HttpOnly, SameSite=Lax)
    { user: {...}, conversationId: uuid }

POST /api/auth/logout
  Response: Clear cookie
```

### 6.2 Boosters APIs

```yaml
# 7단계 초기화
POST /api/step/init
  Body: { conversationId?: uuid, idea: string }
  Response: { conversationId, steps: [...], nextStep: 1 }

# 단계별 제안
POST /api/step/{conversationId}/propose
  Body: { stepIndex: int }
  Response: { aiMessage, stepDraft, nextAction }

# 피드백
POST /api/step/{conversationId}/feedback
  Body: { stepIndex, verdict: "APPROVE|REVISE", feedbackText?: string }
  Response: { stepDraftUpdated, nextStep, done: boolean }

# 최종 보고서
POST /api/step/{conversationId}/finalize
  Response:
    reportId: uuid
    markdown: string
    pdfJobId: uuid
    landingContext: object  # 랜딩 생성용 컨텍스트

# 맞춤형 모듈
PATCH /api/conversations/{id}/custom/selection
  Body: { selectedServices: array }

POST /api/custom/{conversationId}/propose
POST /api/custom/{conversationId}/answer
```

### 6.3 Landing Builder APIs

```yaml
# 컨텍스트 기반 생성
POST /api/landing/generate
  Body:
    conversationId: uuid  # Boosters 완료된 대화
    frameworkOptions:
      framework: "nextjs-14"
      features: ["pricing", "faq"]
  Response:
    projectId: uuid
    generationJobId: uuid
    status: "generating"

# 생성 상태 확인 (SSE)
GET /api/landing/{projectId}/status
  Response: (Server-Sent Events)
    data: { stage: "scaffold", progress: 20 }
    data: { stage: "ai_generation", progress: 50 }
    data: { stage: "install_deps", progress: 75 }
    data: { stage: "build_validation", progress: 90 }
    data: { stage: "complete", previewUrl: "...", progress: 100 }

# 프리뷰 URL
GET /api/landing/{projectId}/preview
  Response: { previewUrl: "https://{projectId}.preview.app" }

# 코드 수정
POST /api/landing/{projectId}/modify
  Body: { prompt: string }
  Response:
    modifiedFiles: array
    version: int
    previewUpdated: boolean

# 버전 관리
GET /api/landing/{projectId}/versions
  Response: { versions: [...] }

POST /api/landing/{projectId}/rollback
  Body: { versionNumber: int }

# 배포
POST /api/landing/{projectId}/deploy
  Body:
    platform: "vercel" | "netlify"
    envVars: object
  Response:
    deploymentId: uuid
    buildLogStream: url  # SSE endpoint

# 배포 상태
GET /api/landing/deployments/{deploymentId}/status
  Response: (SSE)
    data: { stage: "git_push", status: "success" }
    data: { stage: "build", logs: "..." }
    data: { stage: "deployed", url: "https://..." }
```

### 6.4 통합 엔드포인트

```yaml
# 완전한 패키지 생성 (Boosters + Landing)
POST /api/create-full-package
  Body: { idea: string, autoGenerateLanding: boolean }
  Response:
    conversationId: uuid
    stepsInProgress: boolean
    landingGeneration: "pending" | "in_progress"

# 통합 공유
POST /api/share/package
  Body: { conversationId: uuid, projectId?: uuid }
  Response:
    shareId: uuid
    publicUrl: string  # https://app.com/share/{shareId}
    includes:
      reportPdf: boolean
      landingUrl: boolean

GET /api/share/{shareId}
  Response:
    idea: string
    reportPdfUrl: string
    landingUrl: string
    createdAt: timestamp
    metadata: {...}
```

---

## 7. AI Provider 전략

### 7.1 최적 Provider 매핑 (통합)

| 구간/모듈    | 목적             | 1순위               | 폴백        | 이유          |
| ------------ | ---------------- | ------------------- | ----------- | ------------- |
| **Boosters** |
| Step 1       | 아이디어 분류    | GPT-4o-mini         | GPT-4o      | 빠른 분류     |
| Step 2       | 문제 정의        | GPT-4o-mini         | Claude 3.5  | 짧고 정제     |
| Step 3       | 타깃 고객        | GPT-4o-mini         | Claude 3.5  | JTBD 문장화   |
| Step 4       | 가치 제안        | Claude 3.5          | GPT-4o-mini | 카피 톤 우수  |
| Step 5       | 경쟁 우위        | Perplexity          | GPT-4o      | 실시간 검색   |
| Step 6       | 수익 모델        | GPT-4o              | Claude 3.5  | 표/구조화     |
| Step 7       | 도전 과제        | GPT-4o-mini         | Claude 3.5  | 다각도 분석   |
| BM 캔버스    | 9블록 생성       | Perplexity → GPT-4o | Claude 3.5  | 리서치+정규화 |
| **Landing**  |
| 코드 생성    | Next.js 프로젝트 | Claude Code         | Claude 3.5  | 코드 품질     |
| 코드 수정    | 파일 단위 수정   | Claude 3.5          | GPT-4o      | 빠른 수정     |
| 디자인 제안  | UI/UX 개선       | Claude 3.5          | GPT-4o      | 창의성        |

### 7.2 ProviderRouter 로직

```java
@Service
public class ProviderRouter {

    public ProviderConfig route(Phase phase, Context ctx) {
        return switch(phase) {
            // Boosters
            case STEP_1_IDEA -> primary(OPENAI_MINI).fallback(OPENAI_4O);
            case STEP_2_PROBLEM -> primary(OPENAI_MINI).fallback(CLAUDE_35);
            case STEP_4_VALUE -> primary(CLAUDE_35).fallback(OPENAI_MINI);
            case STEP_5_ADVANTAGE -> primary(PERPLEXITY).fallback(OPENAI_4O);

            // Landing
            case LANDING_GENERATE -> primary(CLAUDE_CODE)
                                      .fallback(CLAUDE_35)
                                      .fallback(OPENAI_4O);
            case LANDING_MODIFY -> primary(CLAUDE_35)
                                    .fallback(OPENAI_4O);

            // Custom
            case BM_CANVAS -> chain(PERPLEXITY, OPENAI_4O); // 순차 실행

            default -> primary(OPENAI_4O).fallback(CLAUDE_35);
        };
    }

    private ProviderConfig primary(Provider p) {
        return new ProviderConfig(p, retries=3, timeout=30s);
    }

    private ProviderConfig chain(Provider p1, Provider p2) {
        // p1 결과를 p2에 전달
        return new ChainConfig(p1, p2);
    }
}
```

### 7.3 Prompt 전략

#### Boosters → Landing 컨텍스트 전달

```
PromptBuilder for Landing Generation:

System:
"""
You are generating a Next.js landing page for a validated startup idea.

BUSINESS CONTEXT (from 7-step analysis):
{landing_context}

Your task:
1. Create a complete, production-ready Next.js 14 project
2. Reflect the business context in EVERY section
3. Use Tailwind CSS for styling
4. Ensure mobile responsiveness
5. Optimize for conversion (clear CTAs)

CRITICAL: The landing page must feel cohesive with the business strategy.
Do NOT use generic placeholder text. Use the actual value propositions and messaging.
"""

User:
"""
Generate a landing page with these sections:
- Hero (use value proposition: "{{uvp}}")
- Problem (from pain points: {{problems}})
- Solution (from key messages: {{messages}})
- Pricing (based on model: {{pricing}})
- FAQ (from challenges: {{challenges}})

Target audience: {{targetAudience}}
Tone: {{tone}}
Industry: {{industry}}
"""
```

---

## 8. 서비스 계층 설계

### 8.1 디렉토리 구조

```
backend/src/main/java/com/startup/platform/
├── application/
│   ├── BoostersService          # 7단계 orchestration
│   ├── CustomModuleService      # 맞춤형 모듈
│   ├── LandingGeneratorService  # 랜딩 생성 orchestration
│   └── IntegrationService       # Boosters → Landing 연결
│
├── domain/
│   ├── boosters/
│   │   ├── StepHandler (interface)
│   │   ├── Step1IdeaHandler
│   │   ├── Step2ProblemHandler
│   │   ├── ... (Step 3-7)
│   │   └── ReportGenerator
│   │
│   ├── landing/
│   │   ├── ProjectScaffolder    # 프로젝트 구조 생성
│   │   ├── AICodeGenerator      # AI 코드 생성
│   │   ├── DependencyInstaller  # npm install
│   │   ├── BuildValidator       # next build 검증
│   │   ├── PreviewManager       # Docker 컨테이너 관리
│   │   ├── ModificationHandler  # 수정 처리
│   │   └── DeploymentService    # 배포
│   │
│   └── integration/
│       ├── ContextExtractor     # Boosters → Landing context
│       └── TemplateSelector     # 업종별 템플릿 매핑
│
├── infra/
│   ├── ai/
│   │   ├── OpenAIClient
│   │   ├── ClaudeClient
│   │   ├── PerplexityClient
│   │   └── ProviderRouter
│   │
│   ├── storage/
│   │   ├── S3Service (PDF, 코드 아카이브)
│   │   └── FileSystemService (workspace)
│   │
│   ├── docker/
│   │   └── ContainerOrchestrator
│   │
│   └── deployment/
│       ├── VercelAPI
│       ├── NetlifyAPI
│       └── GitHubAPI
│
└── api/
    ├── BoostersController
    ├── LandingController
    └── IntegrationController
```

### 8.2 핵심 서비스 로직

#### IntegrationService

```java
@Service
public class IntegrationService {

    @Autowired BoostersService boostersService;
    @Autowired LandingGeneratorService landingService;
    @Autowired ContextExtractor contextExtractor;

    /**
     * Boosters 완료 후 자동으로 Landing 생성 제안
     */
    public LandingProposal proposeLanding(UUID conversationId) {
        // 1. Boosters 결과 조회
        Report report = boostersService.getReport(conversationId);

        // 2. Landing Context 추출
        LandingContext ctx = contextExtractor.extract(report);

        // 3. 템플릿 추천
        Template template = templateSelector.recommend(ctx);

        return LandingProposal.builder()
            .conversationId(conversationId)
            .recommendedTemplate(template)
            .context(ctx)
            .estimatedTime("5분")
            .build();
    }

    /**
     * 통합 패키지 생성 (Boosters + Landing 한번에)
     */
    @Async
    public CompletableFuture<FullPackage> createFullPackage(String idea) {
        // 1. Boosters 7단계 자동 실행 (사용자 승인 없이)
        UUID convId = boostersService.initWithIdea(idea);
        boostersService.autoApproveAllSteps(convId);  // 자동 승인 모드
        Report report = boostersService.finalize(convId);

        // 2. Landing 자동 생성
        LandingContext ctx = contextExtractor.extract(report);
        UUID projectId = landingService.generate(ctx);

        // 3. 자동 배포 (선택)
        String deployUrl = landingService.deploy(projectId, "vercel");

        return FullPackage.builder()
            .reportPdfUrl(report.getPdfUrl())
            .landingUrl(deployUrl)
            .shareUrl(generateShareUrl(convId, projectId))
            .build();
    }
}
```

#### ContextExtractor

```java
@Service
public class ContextExtractor {

    public LandingContext extract(Report report) {
        Map<String, Object> stepAnswers = report.getStepAnswers();

        return LandingContext.builder()
            .idea((String) stepAnswers.get("step1_idea"))
            .targetAudience(extractAudience(stepAnswers.get("step3")))
            .valueProposition(extractUVP(stepAnswers.get("step4")))
            .keyMessages(extractMessages(stepAnswers.get("step4")))
            .problems(extractProblems(stepAnswers.get("step2")))
            .advantage(extractAdvantage(stepAnswers.get("step5")))
            .pricing(extractPricing(stepAnswers.get("step6")))
            .challenges(extractChallenges(stepAnswers.get("step7")))
            .tone(inferTone(stepAnswers))
            .industry((String) stepAnswers.get("industry_guess"))
            .build();
    }

    private String extractUVP(Object step4Data) {
        // Step 4 결과에서 핵심 가치 제안 1문장 추출
        String fullText = step4Data.toString();
        // 정규식 또는 AI 재처리로 UVP만 추출
        return aiClient.summarize(fullText, "한 문장으로 핵심 가치 제안만");
    }

    private String inferTone(Map<String, Object> answers) {
        // 업종과 타깃 고객 기반으로 톤 추론
        String industry = (String) answers.get("industry_guess");
        String target = (String) answers.get("step3_target");

        if (industry.contains("B2B") || target.contains("기업")) {
            return "professional";
        } else if (target.contains("20대") || industry.contains("소셜")) {
            return "friendly";
        } else {
            return "balanced";
        }
    }
}
```

---

## 9. 비기능 요구사항

### 9.1 성능

| 메트릭                  | 목표                           | 측정 방법                |
| ----------------------- | ------------------------------ | ------------------------ |
| **Boosters 7단계 완료** | < 15분 (사용자 시간 포함)      | End-to-end 타이머        |
| **AI 단계 생성 시간**   | < 10초 (90th percentile)       | 백엔드 로그              |
| **Landing 코드 생성**   | < 60초                         | 프로젝트 완료 시점       |
| **Preview 시작 시간**   | < 5초                          | Docker 컨테이너 up 시간  |
| **수정 반영 시간**      | < 10초                         | Hot reload 완료 시점     |
| **배포 완료 시간**      | < 3분                          | Vercel 배포 성공         |
| **통합 패키지 생성**    | < 30분                         | 아이디어 입력 → 배포 URL |
| **동시 사용자**         | 1,000명 (초기), 10,000명 (1년) | 로드 테스트              |

### 9.2 확장성

```yaml
Backend (Spring Boot):
  - Horizontal scaling: K8s HPA (CPU > 70%)
  - Pods: 2-10 instances
  - Resources: 2 vCPU, 4GB RAM per pod

Preview Containers:
  - Max per node: 50 containers
  - Auto-cleanup: 30분 idle → terminate
  - 노드 auto-scaling: 컨테이너 80% 사용 시

Database:
  - MariaDB: Primary + 2 Read replicas
  - PostgreSQL: Primary + 1 Read replica
  - Connection pool: HikariCP (max 20/pod)

Cache (Redis):
  - Cluster mode: 3 masters + 3 replicas
  - Eviction: LRU
  - Key patterns:
      - conv:{id}:step:{n} → 24h
      - project:{id}:code → 72h

Storage:
  - S3: Standard → Glacier (90일 후)
  - Workspace: EBS auto-scaling
```

### 9.3 보안

| 영역               | 요구사항                | 구현 방법                      |
| ------------------ | ----------------------- | ------------------------------ |
| **인증**           | OAuth 2.0 only (Google) | Spring Security OAuth2         |
| **세션**           | JWT (HttpOnly cookie)   | 24시간 만료, Refresh token 7일 |
| **API 인증**       | Bearer token            | Authorization header           |
| **코드 실행 격리** | 컨테이너 샌드박스       | Docker seccomp, AppArmor       |
| **파일 업로드**    | 없음 (코드 생성만)      | N/A                            |
| **SQL Injection**  | Prepared statements     | JPA                            |
| **XSS**            | CSP headers             | Spring Security                |
| **Rate Limiting**  | 사용자별 제한           | Redis + Bucket4j               |
| **비밀 관리**      | 환경변수 분리           | AWS Secrets Manager            |
| **CORS**           | 화이트리스트            | Frontend 도메인만              |

**Rate Limits:**

```
전체 API: 60 req/min per user
Step/Landing generate: 10 req/min per user
Preview creation: 5 concurrent per user
Deployment: 3 per hour per user
```

### 9.4 신뢰성

```yaml
SLA: 99.9% uptime (월 43분 다운타임)

Backup:
  - DB: 1시간마다 자동 백업 (30일 보관)
  - S3: Versioning 활성화
  - Workspace: 일 1회 스냅샷

Failover:
  - AI Provider: 자동 폴백 (3초 타임아웃)
  - Database: 자동 read replica 전환
  - Preview: 다른 노드에 재생성

Monitoring:
  - APM: DataDog
  - Logs: ELK Stack
  - Alerts: PagerDuty
  - Uptime: Pingdom (1분 간격)

Metrics:
  - AI API 성공률 > 95%
  - Preview 생성 성공률 > 98%
  - Deployment 성공률 > 90%
```

---

## 10. 마일스톤 & 로드맵

### 10.1 Phase 1: MVP (0-3개월)

#### Month 1: 기반 구축

```
Week 1-2: 인프라
✓ Backend 프로젝트 셋업 (Spring Boot 3.3)
✓ DB 스키마 설계 (MariaDB + PostgreSQL)
✓ Docker 개발 환경
✓ OAuth 인증 구현

Week 3-4: Boosters 코어
✓ Step 1-3 핸들러 구현
✓ OpenAI/Claude 클라이언트
✓ ProviderRouter
✓ 기본 프롬프트 템플릿
```

#### Month 2: Boosters 완성

```
Week 5-6: Step 4-7
✓ 나머지 핸들러 구현
✓ Perplexity 통합 (Step 5)
✓ 보고서 생성 (Markdown)
✓ PDF 내보내기

Week 7-8: 안정화
✓ 피드백 루프 구현
✓ 캐싱 레이어
✓ 에러 핸들링
✓ 베타 테스터 50명
```

#### Month 3: Landing 통합

```
Week 9-10: Landing 코어
✓ ProjectScaffolder
✓ AICodeGenerator (Claude Code)
✓ Preview 시스템 (Docker)
✓ ContextExtractor

Week 11-12: 통합 & 출시
✓ Boosters → Landing 자동 연결
✓ Vercel 배포 연동
✓ 통합 공유 페이지
✓ Public Beta 출시
```

**Deliverable:**

- 아이디어 → 보고서 → 랜딩 → 배포 (전체 플로우 작동)
- 베타 사용자 200명

### 10.2 Phase 2: 제품화 (3-6개월)

#### Month 4-5: 사용성 개선

```
✓ Monaco 코드 에디터 통합
✓ 실시간 수정 (Hot reload)
✓ Undo/Redo (버전 관리)
✓ Netlify 배포 추가
✓ 템플릿 갤러리 (10개)
✓ 온보딩 튜토리얼
```

#### Month 5-6: 스케일 준비

```
✓ K8s 마이그레이션
✓ Redis 클러스터
✓ 로드 테스트 (5,000 동시 사용자)
✓ 결제 시스템 (Stripe)
✓ 프리미엄 플랜 출시
```

**KPI:**

- MAU 2,000명
- 유료 전환율 5%
- NPS > 50

### 10.3 Phase 3: 성장 (6-12개월)

#### Q3 2026

```
✓ 맞춤형 모듈 확장 (10개)
✓ 협업 기능 (팀 워크스페이스)
✓ React + Vite 지원
✓ API 공개 (Beta)
✓ 마켓플레이스 (템플릿 거래)
```

#### Q4 2026

```
✓ AI 디자인 시스템 생성
✓ 멀티페이지 사이트
✓ CMS 통합 (Sanity, Contentful)
✓ 엔터프라이즈 플랜
✓ 화이트라벨 솔루션
```

**목표:**

- MAU 10,000명
- MRR $100K
- Enterprise 고객 10개

---

## 11. 성공 지표 (KPI)

### 11.1 사용자 지표

| 메트릭                 | MVP   | 6개월 | 1년    |
| ---------------------- | ----- | ----- | ------ |
| **Signups**            | 500   | 5,000 | 20,000 |
| **MAU**                | 200   | 2,000 | 10,000 |
| **완성률** (Boosters)  | > 60% | > 75% | > 80%  |
| **완성률** (Landing)   | > 50% | > 65% | > 75%  |
| **통합 플로우 완성률** | > 40% | > 55% | > 70%  |

### 11.2 품질 지표

| 메트릭                   | 목표      | 액션 트리거           |
| ------------------------ | --------- | --------------------- |
| **Boosters 생성 성공률** | > 95%     | < 90% → 긴급 점검     |
| **Landing 생성 성공률**  | > 90%     | < 85% → 프롬프트 개선 |
| **배포 성공률**          | > 90%     | < 85% → 플랫폼 재검토 |
| **AI 응답 품질**         | > 4.0/5.0 | < 3.5 → 모델 재평가   |
| **NPS**                  | > 50      | < 30 → 사용자 인터뷰  |

### 11.3 비즈니스 지표

| 메트릭              | MVP | 6개월 | 1년    |
| ------------------- | --- | ----- | ------ |
| **Free 사용자**     | 500 | 3,500 | 14,000 |
| **Pro 사용자**      | 0   | 150   | 1,500  |
| **Enterprise**      | 0   | 5     | 20     |
| **MRR**             | $0  | $5K   | $50K   |
| **Conversion Rate** | 0%  | 3%    | 7.5%   |

---

## 12. 가격 정책 (통합)

### 12.1 Pricing Tiers

| 티어           | 가격                    | 제공 기능                                                                                                                                                              |
| -------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Free**       | $0                      | • 5 Boosters 분석/month<br>• 3 Landing 생성/month<br>• 워터마크 포함<br>• Public deployment only<br>• 커뮤니티 지원                                                    |
| **Pro**        | $49/month               | • Unlimited Boosters<br>• Unlimited Landing<br>• No watermark<br>• Private repo<br>• Custom domain<br>• Priority AI models<br>• Email 지원<br>• Version history (30일) |
| **Team**       | $149/month<br>(5 seats) | • Pro 모든 기능<br>• 협업 워크스페이스<br>• 댓글 & 피드백<br>• Advanced analytics<br>• 1:1 온보딩<br>• SLA 99.9%                                                       |
| **Enterprise** | Custom                  | • Team 모든 기능<br>• 온프레미스 배포<br>• SSO (SAML)<br>• 전담 매니저<br>• Custom AI training<br>• White-label<br>• SLA 99.95%                                        |

### 12.2 Unit Economics (Pro 플랜)

```
Revenue: $49/month

Costs:
- AI API (혼합):
  • Boosters (7 steps): $3
  • Landing (1 generation): $4
  • Modifications (avg 5): $2
  Total AI: $9/user/month

- Infrastructure:
  • Preview containers: $2
  • Storage (S3): $1
  • Database: $1
  • CDN: $0.5
  Total Infra: $4.5

- Platform fees:
  • Stripe (2.9%): $1.42
  • Vercel/Netlify: $1
  Total Fees: $2.42

Total Cost: $15.92

Gross Margin: $33.08 (67.5%)

Break-even:
- Fixed cost: $30K/month (인건비, 서버)
- 필요 유료 사용자: 907명

Target (1년):
- 10,000 MAU
- 7.5% conversion = 750 Pro users
- MRR = $36.75K
- Gross Profit = $24.81K
- Net Profit ≈ -$5K (근접)
```

---

## 13. 리스크 & 대응 전략

### 13.1 기술 리스크

#### Risk 1: AI 코드 품질 불안정 (Landing)

```
확률: 높음 | 영향: 높음 | 우선순위: 🔴 Critical

원인:
- Claude Code hallucination
- 복잡한 비즈니스 로직 생성 실패
- 빌드 에러

대응:
1. 3단계 검증 파이프라인
   - TypeScript 컴파일
   - ESLint
   - Next.js build
2. 자동 수정 루프 (최대 3회)
   - 빌드 에러 → AI에 피드백 → 재생성
3. 템플릿 기반 폴백
   - 생성 실패 시 검증된 템플릿 사용
4. Human-in-the-loop
   - 에러 케이스 수집 → 프롬프트 개선

목표: 생성 성공률 > 90%
```

#### Risk 2: 컨테이너 리소스 고갈

```
확률: 중간 | 영향: 높음 | 우선순위: 🟡 High

대응:
1. Aggressive TTL (30분)
2. 노드 auto-scaling (K8s)
3. 우선순위 큐 (유료 > 무료)
4. 사용자별 동시 preview 제한 (5개)

목표: Preview 가용성 > 99%
```

### 13.2 비즈니스 리스크

#### Risk 3: 낮은 통합 플로우 완성률

```
확률: 중간 | 영향: 중간 | 우선순위: 🟡 High

원인:
- Boosters → Landing 전환 시 이탈
- 시간 부족 (30분은 긴 시간)

대응:
1. "빠른 시작" 옵션
   - 간소화된 3단계 분석
   - 템플릿 + AI 커스터마이징
2. 중간 저장 & 이메일 알림
   - "완성하지 못한 프로젝트가 있어요"
3. 인센티브
   - 첫 완성 시 Pro 1개월 무료
4. 가이드 비디오
   - 5분짜리 튜토리얼

목표: 통합 완성률 > 55% (6개월)
```

#### Risk 4: AI API 비용 급증

```
확률: 높음 | 영향: 높음 | 우선순위: 🔴 Critical

대응:
1. 비용 최적화
   - Prompt caching (Claude)
   - Response streaming (일부만 생성)
   - 단계별 최적 모델 (mini → 4o → Claude)
2. 사용량 제한
   - Free: 5 Boosters + 3 Landing/month
   - 초과 시 유료 전환 유도
3. 캐싱 전략
   - 유사 프롬프트 재사용 (24h)
4. 가격 책정
   - AI 비용의 5배로 설정

목표: AI 비용 < 수익의 25%
```

---

## 14. 부록

### 14.1 용어 정리

| 용어                  | 정의                                          |
| --------------------- | --------------------------------------------- |
| **Boosters**          | 창업 아이디어 분석 7단계 프로세스             |
| **Landing Context**   | Boosters 결과에서 추출한 랜딩 생성용 데이터   |
| **Step Handler**      | 각 분석 단계를 처리하는 독립 모듈             |
| **Provider Router**   | 단계/모듈별 최적 AI 공급자 선택 로직          |
| **Adaptive Step**     | 사용자 피드백에 따라 단계별로 수정되는 방식   |
| **Preview Container** | 랜딩 페이지를 실행하는 격리된 Docker 환경     |
| **통합 플로우**       | Boosters → Landing → Deployment 전체 프로세스 |

### 14.2 기술 스택 요약

```yaml
Frontend:
  Framework: Next.js 15
  Language: TypeScript 5.3+
  UI: Tailwind CSS 4.0 + shadcn/ui
  State: Zustand
  Editor: Monaco Editor
  WebSocket: Socket.io-client

Backend:
  Framework: Spring Boot 3.3
  Language: Java 21
  API: REST + WebSocket (STOMP)
  ORM: Spring Data JPA

Database:
  Boosters: MariaDB 11
  Landing: PostgreSQL 15
  Cache: Redis 7

AI:
  Primary: Claude 3.5 Sonnet, Claude Code
  Secondary: OpenAI GPT-4o, GPT-4o-mini
  Search: Perplexity

Infrastructure:
  Cloud: AWS
  Container: Docker + ECS
  Storage: S3
  CDN: CloudFront
  CI/CD: GitHub Actions
```

### 14.3 참고 문서

- [창업 Boosters PRD v3.1](원본 문서)
- [Landing Page Builder PRD v1.0](이전 섹션)
- [Anthropic API Docs](https://docs.anthropic.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Spring Boot Reference](https://docs.spring.io/spring-boot/)

---

**Document Version:** 2.0 (Unified)  
**Last Updated:** 2025-10-26  
**Next Review:** 베타 출시 후 (Month 3)
