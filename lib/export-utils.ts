import type { Message } from "@/components/chat-interface"

export function exportAsMarkdown(messages: Message[], title: string): void {
  let content = `# ${title}\n\n`
  content += `생성 날짜: ${new Date().toLocaleDateString("ko-KR")}\n\n---\n\n`

  messages.forEach((message) => {
    const role = message.role === "user" ? "사용자" : "AI 어시스턴트"
    const timestamp = message.timestamp.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })
    content += `## ${role} (${timestamp})\n\n${message.content}\n\n`
  })

  downloadFile(content, `${title}.md`, "text/markdown")
}

export function exportAsText(messages: Message[], title: string): void {
  let content = `${title}\n`
  content += `생성 날짜: ${new Date().toLocaleDateString("ko-KR")}\n`
  content += `${"=".repeat(50)}\n\n`

  messages.forEach((message) => {
    const role = message.role === "user" ? "사용자" : "AI 어시스턴트"
    const timestamp = message.timestamp.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })
    content += `[${role}] ${timestamp}\n${message.content}\n\n${"-".repeat(50)}\n\n`
  })

  downloadFile(content, `${title}.txt`, "text/plain")
}

export function exportAsJSON(messages: Message[], title: string, metadata?: Record<string, any>): void {
  const data = {
    title,
    exportDate: new Date().toISOString(),
    metadata: metadata || {},
    messages: messages.map((msg) => ({
      id: msg.id,
      role: msg.role,
      content: msg.content,
      timestamp: msg.timestamp.toISOString(),
    })),
  }

  const content = JSON.stringify(data, null, 2)
  downloadFile(content, `${title}.json`, "application/json")
}

export function shareConversation(messages: Message[], title: string): void {
  const text = messages
    .map((msg) => {
      const role = msg.role === "user" ? "사용자" : "AI"
      return `${role}: ${msg.content}`
    })
    .join("\n\n")

  if (navigator.share) {
    navigator
      .share({
        title: title,
        text: text,
      })
      .catch((error) => {
        console.log("공유 실패:", error)
        copyToClipboard(text)
      })
  } else {
    copyToClipboard(text)
  }
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function copyToClipboard(text: string): void {
  navigator.clipboard.writeText(text).then(
    () => {
      alert("대화 내용이 클립보드에 복사되었습니다!")
    },
    (err) => {
      console.error("클립보드 복사 실패:", err)
    },
  )
}
