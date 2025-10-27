# 창업 Boosters — API 명세서 (v1.0)

**작성일:** 2025-10-26
**Base URL:** `http://localhost:8080` (개발), `https://api.startup-boosters.com` (프로덕션)
**인증 방식:** JWT (HTTP-only 쿠키)

---

## 목차

1. [인증 (Authentication)](#1-인증-authentication)
2. [대화 관리 (Conversations)](#2-대화-관리-conversations)
3. [메시지 (Messages)](#3-메시지-messages)
4. [내보내기 (Export)](#4-내보내기-export)
5. [공유 (Share)](#5-공유-share)
6. [에러 응답](#6-에러-응답)

---

## 1. 인증 (Authentication)

### 1.1 Google OAuth 로그인 시작

**Endpoint:** `GET /api/auth/google`
**인증 필요:** ❌ 없음

**설명:** Google OAuth 로그인 플로우를 시작합니다. 응답으로 받은 `authorizationUrl`로 리다이렉트하세요.

**Response:**

```json
{
  "authorizationUrl": "https://accounts.google.com/o/oauth2/v2/auth?...",
  "state": "a1b2c3d4-e5f6-...",
  "expiresInSeconds": 300
}
```

**사용 예시:**

```javascript
const response = await fetch("/api/auth/google");
const { authorizationUrl } = await response.json();
window.location.href = authorizationUrl;
```

---

### 1.2 OAuth 콜백 처리

**Endpoint:** `GET /api/auth/callback?code={code}&state={state}`
**인증 필요:** ❌ 없음

**설명:** Google에서 리다이렉트된 콜백을 처리하고 JWT 토큰을 쿠키로 설정합니다.

**Response:** 302 Redirect to `/` (성공)

**쿠키 설정:**

- `ACCESS_TOKEN` (HttpOnly, 15분 유효)
- `REFRESH_TOKEN` (HttpOnly, 7일 유효)

---

### 1.3 프로필 조회

**Endpoint:** `GET /api/auth/profile`
**인증 필요:** ✅ 필요

**Response:**

```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "홍길동",
  "avatarUrl": "https://lh3.googleusercontent.com/...",
  "plan": "FREE"
}
```

---

### 1.4 로그아웃

**Endpoint:** `POST /api/auth/logout`
**인증 필요:** ✅ 필요

**설명:** JWT 쿠키를 삭제합니다.

**Response:** 204 No Content

---

## 2. 대화 관리 (Conversations)

### 2.1 대화 목록 조회

**Endpoint:** `GET /api/conversations`
**인증 필요:** ✅ 필요

**Response:**

```json
{
  "conversations": [
    {
      "id": 123,
      "title": "헬스케어 창업 아이디어",
      "mode": "STEP",
      "lastMessage": "7단계 질문이 모두 완료되었습니다!",
      "updatedAt": "2025-10-26T10:30:00"
    },
    {
      "id": 124,
      "title": "AI 서비스 기획",
      "mode": "CUSTOM",
      "lastMessage": "경쟁사 분석을 진행하고 있습니다.",
      "updatedAt": "2025-10-25T15:20:00"
    }
  ]
}
```

**필드 설명:**

- `mode`: `STEP` (7단계 진행), `CUSTOM` (맞춤 선택), `FREE` (자유 대화)

---

### 2.2 대화 생성

**Endpoint:** `POST /api/conversations`
**인증 필요:** ✅ 필요

**Request:**

```json
{
  "title": "새로운 창업 아이디어",
  "mode": "STEP"
}
```

**Response:**

```json
{
  "id": 125,
  "title": "새로운 창업 아이디어",
  "mode": "STEP",
  "currentStep": 0,
  "createdAt": "2025-10-26T11:00:00"
}
```

**참고:** 대화 생성 시 환영 메시지가 자동으로 추가됩니다.

---

### 2.3 대화 상세 조회

**Endpoint:** `GET /api/conversations/{id}`
**인증 필요:** ✅ 필요

**Response:**

```json
{
  "id": 123,
  "title": "헬스케어 창업 아이디어",
  "mode": "STEP",
  "currentStep": 7,
  "stepAnswers": {
    "1": "헬스케어",
    "2": "만성질환 관리의 어려움",
    "3": "40대 이상 성인"
  },
  "messages": [
    {
      "id": 1,
      "role": "ASSISTANT",
      "content": "안녕하세요! 창업 아이디어를 함께 만들어봅시다.",
      "createdAt": "2025-10-26T09:00:00"
    },
    {
      "id": 2,
      "role": "USER",
      "content": "헬스케어 분야에 관심이 있습니다.",
      "createdAt": "2025-10-26T09:01:00"
    }
  ],
  "createdAt": "2025-10-26T09:00:00",
  "updatedAt": "2025-10-26T10:30:00"
}
```

---

### 2.4 대화 삭제

**Endpoint:** `DELETE /api/conversations/{id}`
**인증 필요:** ✅ 필요

**Response:** 204 No Content

---

## 3. 메시지 (Messages)

### 3.1 메시지 전송 (AI 응답 포함)

**Endpoint:** `POST /api/conversations/{id}/messages`
**인증 필요:** ✅ 필요

**Request (STEP 모드):**

```json
{
  "role": "USER",
  "content": "헬스케어 분야입니다.",
  "mode": "STEP",
  "stepIndex": 1
}
```

**Request (CUSTOM 모드):**

```json
{
  "role": "USER",
  "content": "AI 기반 건강관리 앱을 만들고 싶습니다.",
  "mode": "CUSTOM",
  "serviceId": "svc-idea"
}
```

**Response:**

```json
{
  "userMessage": {
    "id": 10,
    "role": "USER",
    "content": "헬스케어 분야입니다.",
    "createdAt": "2025-10-26T10:00:00"
  },
  "aiMessage": {
    "id": 11,
    "role": "ASSISTANT",
    "content": "헬스케어는 훌륭한 선택입니다! 다음 질문으로 넘어갑니다...",
    "createdAt": "2025-10-26T10:00:05"
  },
  "conversation": {
    "id": 123,
    "mode": "STEP",
    "currentStep": 1,
    "stepAnswers": {
      "1": "헬스케어 분야입니다."
    },
    "updatedAt": "2025-10-26T10:00:05"
  }
}
```

**필드 설명:**

- `mode`: 필수, `STEP` | `CUSTOM` | `FREE`
- `stepIndex`: STEP 모드에서 필수 (1~7)
- `serviceId`: CUSTOM 모드에서 필수
  - `svc-idea`: 아이디어 구체화
  - `svc-competitor`: 경쟁사 분석
  - `svc-bm`: BM 구조화
  - `svc-landing`: 랜딩페이지

**Step 7 완료 시:**

- AI 응답 후 자동으로 최종 보고서가 생성됩니다.
- 보고서 내용이 포함된 추가 메시지가 반환됩니다.

---

## 4. 내보내기 (Export)

### 4.1 보고서 내보내기

**Endpoint:** `POST /api/export`
**인증 필요:** ✅ 필요

**Request:**

```json
{
  "conversationId": 123,
  "format": "PDF"
}
```

**지원 포맷:**

- `PDF`: 스타일이 적용된 PDF 파일
- `MARKDOWN`: 원본 Markdown 텍스트
- `TXT`: 플레인 텍스트
- `JSON`: JSON 형식 (메타데이터 포함)

**Response:**

```json
{
  "url": "https://s3.ap-northeast-2.amazonaws.com/startup-boosters-exports/exports/report_123_20251026_150030_a1b2c3d4.pdf?X-Amz-...",
  "format": "PDF",
  "filename": "report_123_20251026_150030_a1b2c3d4.pdf",
  "expiresInSeconds": 3600
}
```

**참고:**

- `url`은 presigned URL로 60분간 유효합니다.
- 최신 보고서가 자동으로 선택됩니다.
- 보고서가 없는 경우 404 에러가 반환됩니다.

**사용 예시:**

```javascript
const response = await fetch("/api/export", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ conversationId: 123, format: "PDF" }),
});
const { url } = await response.json();
window.open(url, "_blank"); // 새 탭에서 PDF 다운로드
```

---

## 5. 공유 (Share)

### 5.1 공유 링크 생성

**Endpoint:** `POST /api/share`
**인증 필요:** ✅ 필요

**Request:**

```json
{
  "conversationId": 123,
  "expirationDays": 7
}
```

**필드 설명:**

- `expirationDays`: 선택 사항
  - `null` 또는 생략: 무제한
  - `7`: 7일 후 만료
  - `30`: 30일 후 만료

**Response:**

```json
{
  "shareId": "abc123def456",
  "shareUrl": "http://localhost:8080/share/abc123def456",
  "expiresAt": "2025-11-02T10:00:00",
  "createdAt": "2025-10-26T10:00:00"
}
```

---

### 5.2 공유 링크로 대화 조회

**Endpoint:** `GET /api/share/{shareId}`
**인증 필요:** ❌ 없음 (공개 접근)

**Response:**

```json
{
  "shareId": "abc123def456",
  "conversation": {
    "title": "헬스케어 창업 아이디어",
    "mode": "STEP",
    "createdAt": "2025-10-26T09:00:00"
  },
  "messages": [
    {
      "id": 1,
      "role": "ASSISTANT",
      "content": "안녕하세요!",
      "createdAt": "2025-10-26T09:00:00"
    }
  ],
  "latestReport": "# 창업 아이디어 분석 보고서\n\n## 📋 기본 정보\n...",
  "sharedAt": "2025-10-26T10:00:00",
  "viewCount": 5
}
```

**에러:**

- `404 Not Found`: 공유 링크가 존재하지 않음
- `410 Gone`: 공유 링크가 만료됨

**참고:**

- 조회할 때마다 `viewCount`가 증가합니다.
- 비로그인 상태에서도 접근 가능합니다.

---

### 5.3 공유 링크 삭제

**Endpoint:** `DELETE /api/share/{shareId}`
**인증 필요:** ✅ 필요 (소유자만)

**Response:** 204 No Content

---

## 6. 에러 응답

모든 에러는 다음 형식으로 반환됩니다:

```json
{
  "timestamp": "2025-10-26T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "stepIndex is required for STEP mode",
  "path": "/api/conversations/123/messages"
}
```

### 주요 에러 코드

| 상태 코드 | 설명           | 예시                                |
| --------- | -------------- | ----------------------------------- |
| 400       | 잘못된 요청    | 필수 파라미터 누락, 잘못된 포맷     |
| 401       | 인증 필요      | JWT 토큰 없음 또는 만료             |
| 403       | 권한 없음      | 다른 사용자의 대화에 접근 시도      |
| 404       | 리소스 없음    | 존재하지 않는 대화/보고서/공유 링크 |
| 410       | 리소스 만료    | 만료된 공유 링크                    |
| 429       | 요청 제한 초과 | Rate limit 초과 (향후 구현)         |
| 500       | 서버 에러      | 내부 서버 오류                      |

---

## 7. 일반 사항

### 7.1 인증 헤더

JWT 토큰은 HTTP-only 쿠키로 자동 전송됩니다. 별도의 헤더 설정이 필요 없습니다.

```javascript
// ✅ 올바른 방법 (credentials 포함)
fetch("/api/conversations", {
  credentials: "include",
});

// ❌ 잘못된 방법 (쿠키가 전송되지 않음)
fetch("/api/conversations");
```

### 7.2 날짜/시간 형식

모든 날짜/시간은 ISO 8601 형식을 사용합니다:

- 예시: `2025-10-26T10:30:00`
- 시간대: 서버 시간 기준 (Asia/Seoul)

### 7.3 페이지네이션

현재 버전에서는 페이지네이션이 구현되지 않았습니다. 모든 데이터가 한 번에 반환됩니다.

### 7.4 CORS 설정

프론트엔드 도메인은 CORS whitelist에 추가되어야 합니다.

**개발 환경:**

- `http://localhost:3000`
- `http://localhost:5173`

---

## 8. 사용 흐름 예시

### 8.1 Step 모드 전체 플로우

```javascript
// 1. 로그인
const authResponse = await fetch("/api/auth/google");
const { authorizationUrl } = await authResponse.json();
window.location.href = authorizationUrl;

// 2. 콜백 후 자동 리다이렉트, 프로필 확인
const profile = await fetch("/api/auth/profile", {
  credentials: "include",
}).then((res) => res.json());

// 3. 새 대화 생성
const conversation = await fetch("/api/conversations", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ title: "헬스케어 창업", mode: "STEP" }),
}).then((res) => res.json());

// 4. Step 1~7 진행
for (let step = 1; step <= 7; step++) {
  const answer = prompt(`Step ${step} 답변을 입력하세요`);

  const response = await fetch(
    `/api/conversations/${conversation.id}/messages`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        role: "USER",
        content: answer,
        mode: "STEP",
        stepIndex: step,
      }),
    }
  ).then((res) => res.json());

  console.log("AI 응답:", response.aiMessage.content);
}

// 5. Step 7 완료 후 보고서 내보내기
const exportResponse = await fetch("/api/export", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ conversationId: conversation.id, format: "PDF" }),
}).then((res) => res.json());

window.open(exportResponse.url, "_blank");

// 6. 공유 링크 생성
const shareResponse = await fetch("/api/share", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ conversationId: conversation.id, expirationDays: 7 }),
}).then((res) => res.json());

console.log("공유 URL:", shareResponse.shareUrl);
```

---

## 9. Swagger UI

대화형 API 문서는 다음 주소에서 확인할 수 있습니다:

**Swagger UI:** `http://localhost:8080/swagger-ui`
**OpenAPI Spec:** `http://localhost:8080/v3/api-docs`

---

## 10. 개발 환경 설정

### 필수 환경 변수

```bash
# Google OAuth
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# JWT
JWT_SECRET=base64-encoded-secret

# AWS S3 (Export 기능용)
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=ap-northeast-2
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key

# Database
SPRING_DATASOURCE_URL=jdbc:mariadb://localhost:3306/startup_boosters
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=password
```

### 로컬 테스트

```bash
# 서버 실행
./gradlew bootRun

# 테스트 실행
./gradlew test
```

---

**문서 버전:** v1.0
**마지막 업데이트:** 2025-10-26
**담당자:** 백엔드팀
