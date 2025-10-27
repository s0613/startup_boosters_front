"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Menu, ChevronRight, Zap, ArrowRight } from "lucide-react"
import { MessageBubble } from "@/components/message-bubble"
import { StepCard } from "@/components/step-card"
import { TypingIndicator } from "@/components/typing-indicator"
import { ProgressTracker } from "@/components/progress-tracker"
import { QuickReplyButtons } from "@/components/quick-reply-buttons"
import { ServiceSelectionCard } from "@/components/service-selection-card"
import { ExportMenu } from "@/components/export-menu"
import { ConversationSidebar, type Conversation } from "@/components/conversation-sidebar"
import { stepFlowQuestions, stepTitles } from "@/lib/step-flow-data"
import { customServices } from "@/lib/custom-services-data"
import { exportAsMarkdown, exportAsText, exportAsJSON, shareConversation } from "@/lib/export-utils"

export type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  quickReplies?: string[]
  showServiceSelection?: boolean
}

export function ChatInterface() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeConversationId, setActiveConversationId] = useState("1")
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "새로운 대화",
      lastMessage: "안녕하세요! 창업 Boosters입니다...",
      timestamp: new Date(),
      mode: null,
      currentStep: 0,
      stepAnswers: {},
      selectedServices: [],
      customAnswers: {},
      currentCustomService: 0,
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "안녕하세요! 창업 Boosters입니다. 30분 안에 당신의 창업 아이디어를 완성해드립니다.\n\n어떤 방식으로 시작하시겠어요?",
          timestamp: new Date(),
        },
      ],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const activeConversation = conversations.find((c) => c.id === activeConversationId)
  const messages = activeConversation?.messages || []
  const conversationMode = activeConversation?.mode
  const currentStep = activeConversation?.currentStep || 0
  const currentCustomService = activeConversation?.currentCustomService || 0

  const progressSteps =
    conversationMode === "step-by-step"
      ? stepTitles.map((title, index) => ({
          id: index + 1,
          title,
          completed: (activeConversation?.stepAnswers?.[index + 1] ?? false) !== false,
        }))
      : []

  const handleExport = (format: "txt" | "md" | "json") => {
    if (!activeConversation) return

    const metadata = {
      mode: activeConversation.mode,
      stepAnswers: activeConversation.stepAnswers,
      customAnswers: activeConversation.customAnswers,
      selectedServices: activeConversation.selectedServices,
    }

    switch (format) {
      case "md":
        exportAsMarkdown(messages, activeConversation.title)
        break
      case "txt":
        exportAsText(messages, activeConversation.title)
        break
      case "json":
        exportAsJSON(messages, activeConversation.title, metadata)
        break
    }
  }

  const handleShare = () => {
    if (!activeConversation) return
    shareConversation(messages, activeConversation.title)
  }

  const handleNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: "새로운 대화",
      lastMessage: "안녕하세요! 창업 Boosters입니다...",
      timestamp: new Date(),
      mode: null,
      currentStep: 0,
      stepAnswers: {},
      selectedServices: [],
      customAnswers: {},
      currentCustomService: 0,
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "안녕하세요! 창업 Boosters입니다. 30분 안에 당신의 창업 아이디어를 완성해드립니다.\n\n어떤 방식으로 시작하시겠어요?",
          timestamp: new Date(),
        },
      ],
    }
    setConversations([newConv, ...conversations])
    setActiveConversationId(newConv.id)
    setSelectedServices([])
  }

  const handleDeleteConversation = (id: string) => {
    const filtered = conversations.filter((c) => c.id !== id)
    setConversations(filtered)
    if (activeConversationId === id && filtered.length > 0) {
      setActiveConversationId(filtered[0].id)
    }
  }

  const updateConversationMessages = (newMessages: Message[], updates?: Partial<Conversation>) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: newMessages,
              lastMessage: newMessages[newMessages.length - 1]?.content || conv.lastMessage,
              timestamp: new Date(),
              title:
                newMessages.length > 1 && conv.title === "새로운 대화"
                  ? newMessages[1].content.slice(0, 30) + "..."
                  : conv.title,
              ...updates,
            }
          : conv,
      ),
    )
  }

  const handleStepAnswer = (answer: string) => {
    if (!activeConversation || conversationMode !== "step-by-step") return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: answer,
      timestamp: new Date(),
    }

    const updatedMessages = [...messages, userMessage]
    const nextStepIndex = currentStep + 1

    const updatedAnswers = {
      ...activeConversation.stepAnswers,
      [currentStep + 1]: answer,
    }

    updateConversationMessages(updatedMessages, {
      currentStep: nextStepIndex,
      stepAnswers: updatedAnswers,
    })

    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)

      if (nextStepIndex < stepFlowQuestions.length) {
        const nextQuestion = stepFlowQuestions[nextStepIndex]
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: nextQuestion.question,
          timestamp: new Date(),
          quickReplies: nextQuestion.quickReplies,
        }
        updateConversationMessages([...updatedMessages, aiResponse], {
          currentStep: nextStepIndex,
          stepAnswers: updatedAnswers,
        })
      } else {
        const summaryMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "훌륭합니다! 모든 단계를 완료하셨습니다. 🎉\n\n입력하신 정보를 바탕으로 창업 아이디어 보고서를 생성하고 있습니다. 잠시만 기다려주세요...",
          timestamp: new Date(),
        }
        updateConversationMessages([...updatedMessages, summaryMessage], {
          currentStep: nextStepIndex,
          stepAnswers: updatedAnswers,
        })

        setTimeout(() => {
          const reportMessage: Message = {
            id: (Date.now() + 2).toString(),
            role: "assistant",
            content: generateFinalReport(updatedAnswers),
            timestamp: new Date(),
          }
          updateConversationMessages([...updatedMessages, summaryMessage, reportMessage], {
            currentStep: nextStepIndex,
            stepAnswers: updatedAnswers,
          })
        }, 2000)
      }
    }, 1500)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    if (conversationMode === "step-by-step" && currentStep < stepFlowQuestions.length) {
      handleStepAnswer(inputValue)
      setInputValue("")
      return
    }

    if (
      conversationMode === "custom" &&
      activeConversation?.selectedServices &&
      currentCustomService < activeConversation.selectedServices.length
    ) {
      handleCustomAnswer(inputValue)
      setInputValue("")
      return
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    const updatedMessages = [...messages, newMessage]
    updateConversationMessages(updatedMessages)
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "좋습니다! 그 아이디어에 대해 더 자세히 알려주세요.",
        timestamp: new Date(),
      }
      updateConversationMessages([...updatedMessages, aiResponse])
    }, 1500)
  }

  const handleStepByStep = () => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "단계별 진행을 선택했습니다.",
      timestamp: new Date(),
    }
    const updatedMessages = [...messages, userMessage]
    updateConversationMessages(updatedMessages, { mode: "step-by-step", currentStep: 0 })
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const firstQuestion = stepFlowQuestions[0]
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `완벽합니다! 단계별로 진행하겠습니다.\n\n${firstQuestion.question}`,
        timestamp: new Date(),
        quickReplies: firstQuestion.quickReplies,
      }
      updateConversationMessages([...updatedMessages, aiResponse], { mode: "step-by-step", currentStep: 0 })
    }, 1500)
  }

  const handleCustomSelection = () => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "맞춤 선택을 선택했습니다.",
      timestamp: new Date(),
    }
    const updatedMessages = [...messages, userMessage]
    updateConversationMessages(updatedMessages, { mode: "custom" })
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "좋습니다! 필요한 서비스를 선택해주세요. 여러 개를 선택할 수 있습니다.",
        timestamp: new Date(),
        showServiceSelection: true,
      }
      updateConversationMessages([...updatedMessages, aiResponse], { mode: "custom" })
    }, 1500)
  }

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    )
  }

  const handleStartCustomServices = () => {
    if (selectedServices.length === 0) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: `선택한 서비스: ${selectedServices.map((id) => customServices.find((s) => s.id === id)?.title).join(", ")}`,
      timestamp: new Date(),
    }

    const updatedMessages = [...messages, userMessage]
    updateConversationMessages(updatedMessages, {
      selectedServices: selectedServices,
      currentCustomService: 0,
    })

    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const firstService = customServices.find((s) => s.id === selectedServices[0])
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `좋습니다! ${selectedServices.length}개의 서비스를 선택하셨네요.\n\n첫 번째로 "${firstService?.title}"부터 시작하겠습니다.\n\n${firstService?.question}`,
        timestamp: new Date(),
      }
      updateConversationMessages([...updatedMessages, aiResponse], {
        selectedServices: selectedServices,
        currentCustomService: 0,
      })
    }, 1500)
  }

  const handleCustomAnswer = (answer: string) => {
    if (!activeConversation || conversationMode !== "custom") return

    const currentServiceId = activeConversation.selectedServices?.[currentCustomService]
    if (!currentServiceId) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: answer,
      timestamp: new Date(),
    }

    const updatedMessages = [...messages, userMessage]
    const updatedAnswers = {
      ...activeConversation.customAnswers,
      [currentServiceId]: answer,
    }

    updateConversationMessages(updatedMessages, {
      customAnswers: updatedAnswers,
    })

    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      
      // 현재 서비스의 결과를 생성
      const currentService = customServices.find((s) => s.id === currentServiceId)
      let resultContent = ""
      
      switch (currentServiceId) {
        case "svc-idea":
          resultContent = generateIdeaReport(answer)
          break
        case "svc-competitor":
          resultContent = generateCompetitorReport(answer)
          break
        case "svc-bm":
          resultContent = generateBMReport(answer)
          break
        case "svc-landing":
          resultContent = generateLandingReport(answer)
          break
        default:
          resultContent = answer
      }
      
      const resultMessage: Message = {
        id: (Date.now() + 0.5).toString(),
        role: "assistant",
        content: `### ${currentService?.title} 결과\n\n${resultContent}`,
        timestamp: new Date(),
      }
      
      const nextServiceIndex = currentCustomService + 1

      if (nextServiceIndex < (activeConversation.selectedServices?.length || 0)) {
        const nextServiceId = activeConversation.selectedServices?.[nextServiceIndex]
        const nextService = customServices.find((s) => s.id === nextServiceId)

        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `훌륭합니다! 다음은 "${nextService?.title}"입니다.\n\n${nextService?.question}`,
          timestamp: new Date(),
        }
        updateConversationMessages([...updatedMessages, resultMessage, aiResponse], {
          customAnswers: updatedAnswers,
          currentCustomService: nextServiceIndex,
        })
      } else {
        const summaryMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "완벽합니다! 선택하신 모든 서비스를 완료하셨습니다.\n\n입력하신 정보를 바탕으로 최종 요약 보고서를 생성하고 있습니다...",
          timestamp: new Date(),
        }
        updateConversationMessages([...updatedMessages, resultMessage, summaryMessage], {
          customAnswers: updatedAnswers,
          currentCustomService: nextServiceIndex,
        })

        setTimeout(() => {
          const reportMessage: Message = {
            id: (Date.now() + 2).toString(),
            role: "assistant",
            content: generateCustomReport(updatedAnswers, activeConversation.selectedServices || []),
            timestamp: new Date(),
          }
          updateConversationMessages([...updatedMessages, resultMessage, summaryMessage, reportMessage], {
            customAnswers: updatedAnswers,
            currentCustomService: nextServiceIndex,
          })
        }, 2000)
      }
    }, 1500)
  }

  return (
    <div className="flex h-screen bg-background">
      <ConversationSidebar
        isOpen={sidebarOpen}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onClose={() => setSidebarOpen(false)}
        onNewConversation={handleNewConversation}
        onConversationClick={(id) => setActiveConversationId(id)}
        onDeleteConversation={handleDeleteConversation}
      />

      <main className={`flex flex-1 flex-col transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-0"}`}>
        <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4 shrink-0">
          {!sidebarOpen && (
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-8 w-8">
              <Menu className="h-4 w-4" />
            </Button>
          )}
          <div className="flex-1 text-center">
            <h1 className="text-lg font-semibold text-foreground">창업 아이디어 개발</h1>
          </div>
          <ExportMenu onExport={handleExport} onShare={handleShare} disabled={messages.length <= 1} />
        </header>

        <ScrollArea className="flex-1">
          <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
            {conversationMode === "step-by-step" && progressSteps.length > 0 && (
              <ProgressTracker steps={progressSteps} currentStep={currentStep} />
            )}

            {messages.map((message) => (
              <div key={message.id} className="space-y-3">
                <MessageBubble
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                  showTimestamp={true}
                />
                {message.role === "assistant" && message.quickReplies && (
                  <QuickReplyButtons options={message.quickReplies} onSelect={handleStepAnswer} />
                )}
                {message.role === "assistant" && message.showServiceSelection && (
                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {customServices.map((service) => (
                        <ServiceSelectionCard
                          key={service.id}
                          id={service.id}
                          icon={service.icon}
                          title={service.title}
                          description={service.description}
                          estimatedTime={service.estimatedTime}
                          selected={selectedServices.includes(service.id)}
                          onToggle={handleServiceToggle}
                        />
                      ))}
                    </div>
                    <Button
                      onClick={handleStartCustomServices}
                      disabled={selectedServices.length === 0}
                      className="w-full"
                      size="lg"
                    >
                      선택 완료 ({selectedServices.length}개)
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {isTyping && <TypingIndicator />}

            {messages.length === 1 && !isTyping && (
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <StepCard
                    icon={ChevronRight}
                    title="단계별 진행"
                    description="20-30분 소요 • 전체 프로세스 진행"
                    onClick={handleStepByStep}
                    variant="accent"
                  />
                  <StepCard
                    icon={Zap}
                    title="맞춤 선택"
                    description="5-10분 소요 • 원하는 서비스만 선택"
                    onClick={handleCustomSelection}
                  />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="border-t border-border bg-card px-4 py-4 shrink-0">
          <div className="mx-auto max-w-3xl">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                placeholder="메시지를 입력하세요..."
                className="flex-1 bg-background"
              />
              <Button onClick={handleSendMessage} disabled={!inputValue.trim()} size="icon" className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              창업 Boosters는 실수를 할 수 있습니다. 중요한 정보는 확인하세요.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

function generateFinalReport(answers: Record<number, string>): string {
  return `# 창업 아이디어 분석 보고서

## 📋 기본 정보
**창업 분야**: ${answers[1] || "미정"}

## 🎯 문제 정의 및 솔루션
${answers[2] || "정보 없음"}

## 👥 타겟 고객
${answers[3] || "정보 없음"}

## 💎 핵심 가치 제안
${answers[4] || "정보 없음"}

## 🏆 경쟁 우위
${answers[5] || "정보 없음"}

## 💰 수익 모델
${answers[6] || "미정"}

## ⚠️ 주요 도전 과제
${answers[7] || "정보 없음"}

---

**다음 단계 추천사항**:
1. 타겟 고객 인터뷰를 통한 검증
2. MVP(최소 기능 제품) 개발 계획 수립
3. 초기 자금 조달 방안 검토
4. 팀 구성 및 역할 분담

보고서를 다운로드하려면 상단의 다운로드 버튼을 클릭하세요.`
}

function generateCustomReport(answers: Record<string, string>, selectedServiceIds: string[]): string {
  let report = "# 맞춤 창업 아이디어 보고서\n\n"

  selectedServiceIds.forEach((serviceId) => {
    const service = customServices.find((s) => s.id === serviceId)
    const answer = answers[serviceId]

    if (service && answer) {
      report += `## ${service.title}\n\n`
      
      // 서비스별 출력 형식
      switch (serviceId) {
        case "svc-idea":
          report += generateIdeaReport(answer)
          break
        case "svc-competitor":
          report += generateCompetitorReport(answer)
          break
        case "svc-bm":
          report += generateBMReport(answer)
          break
        case "svc-landing":
          report += generateLandingReport(answer)
          break
        default:
          report += `${answer}\n\n`
      }
    }
  })

  report += `---\n\n**선택하신 서비스**: ${selectedServiceIds.length}개\n\n`
  report += `보고서를 다운로드하려면 상단의 다운로드 버튼을 클릭하세요.`

  return report
}

function generateIdeaReport(answer: string): string {
  return `### 엘리베이터 피치 (한 줄)\n${answer}\n\n### 핵심 기능 3가지\n1. [구현 예정]\n2. [구현 예정]\n3. [구현 예정]\n\n### 초기 가설\n- 고객 니즈: [검증 필요]\n- 가치 실현: [검증 필요]\n- 성장 가능성: [검증 필요]\n\n`
}

function generateCompetitorReport(answer: string): string {
  return `### 경쟁사 리스트\n${answer}\n\n### 간단 비교표\n| 항목 | 우리 서비스 | 경쟁사 |\n|------|------------|--------|\n| 차별점1 | ✅ | - |\n| 차별점2 | ✅ | - |\n| 차별점3 | ✅ | - |\n\n### 차별화 포인트\n1. [핵심 차별화 요소]\n2. [핵심 차별화 요소]\n3. [핵심 차별화 요소]\n\n`
}

function generateBMReport(answer: string): string {
  return `### 비즈니스 모델 캔버스 9요소\n\n**1. 고객 세그먼트 (CS)**\n- [ ]\n\n**2. 가치 제안 (VP)**\n- [ ]\n\n**3. 채널 (CH)**\n- [ ]\n\n**4. 고객 관계 (CR)**\n- [ ]\n\n**5. 수익원 (RS)**\n${answer}\n\n**6. 핵심 자원 (KR)**\n- [ ]\n\n**7. 핵심 활동 (KA)**\n- [ ]\n\n**8. 핵심 파트너 (KP)**\n- [ ]\n\n**9. 비용 구조 (C$)**\n- [ ]\n\n### 우선순위 3개\n1. [가장 중요한 요소]\n2. [차순위 요소]\n3. [세 번째 요소]\n\n`
}

function generateLandingReport(answer: string): string {
  return `### Hero 카피\n"${answer}"\n\n### 섹션 구성\n\n#### 1. Problem (문제)\n- [핵심 문제 정의]\n\n#### 2. Solution (해결책)\n- [제품/서비스 솔루션]\n\n#### 3. Features (기능)\n- [주요 기능 3개]\n\n#### 4. CTA (Call-to-Action)\n${answer}\n\n### HTML 초안 (Tailwind CSS)\n\`\`\`html\n<div class="container mx-auto px-4 py-16">\n  <h1 class="text-4xl font-bold">${answer}</h1>\n  <p class="mt-4 text-xl text-gray-600">[부제목]</p>\n  <button class="mt-8 px-8 py-3 bg-blue-600 text-white rounded-lg">\n    시작하기\n  </button>\n</div>\n\`\`\`\n\n`
}
