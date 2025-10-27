"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = {
  id: number
  title: string
  completed: boolean
}

type ProgressTrackerProps = {
  steps: Step[]
  currentStep: number
}

export function ProgressTracker({ steps, currentStep }: ProgressTrackerProps) {
  return (
    <div className="w-full bg-card border border-border rounded-lg p-4 mb-6 animate-in fade-in slide-in-from-top-2 duration-500">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">진행 상황</h3>
        <span className="text-xs text-muted-foreground">
          {steps.filter((s) => s.completed).length} / {steps.length} 완료
        </span>
      </div>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300",
                step.completed
                  ? "bg-accent text-accent-foreground"
                  : currentStep === index
                    ? "bg-accent/20 text-accent border-2 border-accent"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {step.completed ? <Check className="h-3 w-3" /> : index + 1}
            </div>
            <div className="flex-1">
              <p
                className={cn(
                  "text-sm transition-colors duration-200",
                  step.completed
                    ? "text-foreground font-medium"
                    : currentStep === index
                      ? "text-foreground font-medium"
                      : "text-muted-foreground",
                )}
              >
                {step.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
