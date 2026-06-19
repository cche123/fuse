"use client";

import { cn } from "@/lib/utils";

export function AIThinking({ label = "Analyzing..." }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 border border-[var(--status-ai)]/20 bg-[var(--status-ai-bg)] px-5 py-4">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-[var(--status-ai)] animate-pulse"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
      <span className="text-sm text-[var(--status-ai)]">{label}</span>
    </div>
  );
}

export function AIProgressSteps({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <div className="space-y-0 border border-[var(--border)]">
      {steps.map((step, i) => (
        <div
          key={step}
          className={cn(
            "flex items-center gap-4 border-b border-[var(--border)] px-4 py-3 text-sm last:border-b-0",
            i < currentStep && "text-[var(--status-positive)]",
            i === currentStep && "bg-[var(--status-ai-bg)] text-[var(--status-ai)]",
            i > currentStep && "text-muted"
          )}
        >
          <span className="w-5 shrink-0 font-mono text-xs text-muted-faint">
            {i < currentStep ? "✓" : String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0">{step}</span>
        </div>
      ))}
    </div>
  );
}
