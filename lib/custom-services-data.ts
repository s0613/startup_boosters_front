import { Lightbulb, TrendingUp, DollarSign, Rocket } from "lucide-react"

export type ServiceOption = {
  id: string
  icon: any
  title: string
  description: string
  estimatedTime: string
  question: string
}

export const customServices: ServiceOption[] = [
  {
    id: "svc-idea",
    icon: Lightbulb,
    title: "아이디어 구체화",
    description: "엘리베이터 피치와 핵심 기능, 초기 가설을 도출합니다.",
    estimatedTime: "5-7분",
    question: "아이디어를 한 줄로 설명해주세요. (예: '일회용 컵 없는 카페 플랫폼')",
  },
  {
    id: "svc-competitor",
    icon: TrendingUp,
    title: "경쟁사 분석",
    description: "경쟁사 리스트와 비교표, 차별화 포인트를 분석합니다.",
    estimatedTime: "5-7분",
    question: "가장 유사한 서비스/경쟁사는 무엇인가요? (최대 5개까지)",
  },
  {
    id: "svc-bm",
    icon: DollarSign,
    title: "BM 구조화",
    description: "비즈니스 모델 캔버스 9요소를 정리하고 우선순위를 설정합니다.",
    estimatedTime: "7-10분",
    question: "핵심 수익 구조를 설명해주세요. (예: 구독, 수수료, 광고 등)",
  },
  {
    id: "svc-landing",
    icon: Rocket,
    title: "랜딩페이지 초안",
    description: "Hero 카피와 섹션 구성, 간단한 HTML 초안을 제공합니다.",
    estimatedTime: "5-7분",
    question: "랜딩에 들어갈 핵심 문구/CTA(행동 유도 문구)를 알려주세요.",
  },
]
