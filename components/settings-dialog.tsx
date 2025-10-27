"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, User, CreditCard, Bell, Shield } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type UserProfile = {
  name: string
  email: string
  industry: string
  experience: string
  language: string
}

type UsageStats = {
  conversationsUsed: number
  conversationsLimit: number
  exportsUsed: number
  exportsLimit: number
  plan: "free" | "pro" | "enterprise"
}

type NotificationSettings = {
  emailNotifications: boolean
  weeklyReport: boolean
  productUpdates: boolean
}

export function SettingsDialog() {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [profile, setProfile] = useState<UserProfile>({
    name: "사용자",
    email: "user@example.com",
    industry: "technology",
    experience: "beginner",
    language: "ko",
  })

  const [usage, setUsage] = useState<UsageStats>({
    conversationsUsed: 3,
    conversationsLimit: 10,
    exportsUsed: 5,
    exportsLimit: 20,
    plan: "free",
  })

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    weeklyReport: false,
    productUpdates: true,
  })

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }
  }, [])

  const handleThemeChange = (newTheme: "light" | "dark") => {
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const usagePercentage = (usage.conversationsUsed / usage.conversationsLimit) * 100

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>설정</DialogTitle>
          <DialogDescription>계정 설정 및 개인화 옵션을 관리하세요.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" />
              프로필
            </TabsTrigger>
            <TabsTrigger value="usage">
              <CreditCard className="mr-2 h-4 w-4" />
              사용량
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="mr-2 h-4 w-4" />
              알림
            </TabsTrigger>
            <TabsTrigger value="privacy">
              <Shield className="mr-2 h-4 w-4" />
              개인정보
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="theme">테마</Label>
              <Select value={theme} onValueChange={(value) => handleThemeChange(value as "light" | "dark")}>
                <SelectTrigger id="theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">라이트 모드 (화이트)</SelectItem>
                  <SelectItem value="dark">다크 모드 (블랙)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">산업 분야</Label>
              <Select value={profile.industry} onValueChange={(value) => setProfile({ ...profile, industry: value })}>
                <SelectTrigger id="industry">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">기술/IT</SelectItem>
                  <SelectItem value="healthcare">헬스케어</SelectItem>
                  <SelectItem value="education">교육</SelectItem>
                  <SelectItem value="finance">금융</SelectItem>
                  <SelectItem value="retail">유통/소매</SelectItem>
                  <SelectItem value="other">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">창업 경험</Label>
              <Select
                value={profile.experience}
                onValueChange={(value) => setProfile({ ...profile, experience: value })}
              >
                <SelectTrigger id="experience">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">초보 (처음 시작)</SelectItem>
                  <SelectItem value="intermediate">중급 (1-2회 경험)</SelectItem>
                  <SelectItem value="advanced">고급 (3회 이상)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="language">언어</Label>
              <Select value={profile.language} onValueChange={(value) => setProfile({ ...profile, language: value })}>
                <SelectTrigger id="language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full">프로필 저장</Button>
          </TabsContent>

          <TabsContent value="usage" className="space-y-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">현재 플랜</span>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {usage.plan === "free" ? "무료" : usage.plan === "pro" ? "프로" : "엔터프라이즈"}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">대화 사용량</span>
                  <span className="font-medium">
                    {usage.conversationsUsed} / {usage.conversationsLimit}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full bg-accent transition-all"
                    style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">내보내기 사용량</span>
                  <span className="font-medium">
                    {usage.exportsUsed} / {usage.exportsLimit}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full bg-accent transition-all"
                    style={{ width: `${(usage.exportsUsed / usage.exportsLimit) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {usage.plan === "free" && (
              <div className="rounded-lg border border-accent/50 bg-accent/10 p-4">
                <h4 className="mb-2 font-semibold text-accent-foreground">프로 플랜으로 업그레이드</h4>
                <ul className="mb-4 space-y-1 text-sm text-muted-foreground">
                  <li>• 무제한 대화</li>
                  <li>• 무제한 내보내기</li>
                  <li>• 우선 지원</li>
                  <li>• 고급 분석 기능</li>
                </ul>
                <Button className="w-full">업그레이드 (₩9,900/월)</Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">이메일 알림</Label>
                  <p className="text-sm text-muted-foreground">중요한 업데이트를 이메일로 받습니다</p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="weekly-report">주간 리포트</Label>
                  <p className="text-sm text-muted-foreground">매주 활동 요약을 받습니다</p>
                </div>
                <Switch
                  id="weekly-report"
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReport: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="product-updates">제품 업데이트</Label>
                  <p className="text-sm text-muted-foreground">새로운 기능 및 개선사항 알림</p>
                </div>
                <Switch
                  id="product-updates"
                  checked={notifications.productUpdates}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, productUpdates: checked })}
                />
              </div>
            </div>

            <Button className="w-full">알림 설정 저장</Button>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-4">
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-4">
                <h4 className="mb-2 font-semibold">데이터 보안</h4>
                <p className="text-sm text-muted-foreground">
                  모든 대화 내용은 암호화되어 안전하게 저장됩니다. 귀하의 데이터는 AI 학습에 사용되지 않습니다.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <h4 className="mb-2 font-semibold">데이터 내보내기</h4>
                <p className="mb-3 text-sm text-muted-foreground">모든 대화 기록을 다운로드할 수 있습니다.</p>
                <Button variant="outline" className="w-full bg-transparent">
                  내 데이터 다운로드
                </Button>
              </div>

              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                <h4 className="mb-2 font-semibold text-destructive">계정 삭제</h4>
                <p className="mb-3 text-sm text-muted-foreground">
                  계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
                </p>
                <Button variant="destructive" className="w-full">
                  계정 삭제
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
