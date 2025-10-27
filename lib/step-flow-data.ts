export type StepFlowData = {
  stepId: number
  question: string
  quickReplies?: string[]
  nextStep?: (answer: string) => number
}

export const stepFlowQuestions: StepFlowData[] = [
  {
    stepId: 1,
    question: "먼저, 어떤 분야의 창업을 생각하고 계신가요?",
    quickReplies: ["IT/소프트웨어", "제조/생산", "서비스업", "유통/판매", "교육", "기타"],
  },
  {
    stepId: 2,
    question: "구체적으로 어떤 문제를 해결하고 싶으신가요? 고객이 겪고 있는 불편함이나 니즈를 설명해주세요.",
  },
  {
    stepId: 3,
    question: "타겟 고객은 누구인가요? 연령대, 직업, 관심사 등을 자유롭게 설명해주세요.",
  },
  {
    stepId: 4,
    question: "이 아이디어의 핵심 가치는 무엇인가요? 고객이 왜 당신의 제품/서비스를 선택해야 할까요?",
  },
  {
    stepId: 5,
    question: "비슷한 경쟁사나 대체재가 있나요? 있다면 어떤 차별점을 가지고 있나요?",
  },
  {
    stepId: 6,
    question: "수익 모델은 어떻게 생각하고 계신가요?",
    quickReplies: ["제품 판매", "구독 서비스", "광고", "수수료", "프리미엄 모델", "아직 미정"],
  },
  {
    stepId: 7,
    question: "완벽합니다! 마지막으로, 이 아이디어를 실현하는 데 가장 큰 도전 과제는 무엇이라고 생각하시나요?",
  },
]

export const stepTitles = [
  "창업 분야 선택",
  "문제 정의",
  "타겟 고객 분석",
  "핵심 가치 제안",
  "경쟁 분석",
  "수익 모델",
  "도전 과제 파악",
]
