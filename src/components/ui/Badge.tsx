import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "positive" | "caution" | "critical" | "neutral" | "ai";

const variants: Record<BadgeVariant, string> = {
  default: "text-muted border-[var(--border)] bg-[var(--accent-soft)]",
  positive: "text-[var(--status-positive)] border-[var(--status-positive)]/20 bg-[var(--status-positive-bg)]",
  caution: "text-[var(--status-caution)] border-[var(--status-caution)]/20 bg-[var(--status-caution-bg)]",
  critical: "text-[var(--status-critical)] border-[var(--status-critical)]/20 bg-[var(--status-critical-bg)]",
  neutral: "text-[var(--status-neutral)] border-[var(--status-neutral)]/20 bg-[var(--status-neutral-bg)]",
  ai: "text-[var(--status-ai)] border-[var(--status-ai)]/20 bg-[var(--status-ai-bg)]",
};

/** @deprecated use semantic names: positive, caution, critical */
export const badgeLegacyMap = {
  success: "positive",
  warning: "caution",
  danger: "critical",
  info: "neutral",
} as const;

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant | "success" | "warning" | "danger" | "info";
  className?: string;
}) {
  const resolved =
    variant === "success"
      ? "positive"
      : variant === "warning"
        ? "caution"
        : variant === "danger"
          ? "critical"
          : variant === "info"
            ? "neutral"
            : variant;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-medium tracking-wide",
        variants[resolved as BadgeVariant],
        className
      )}
    >
      {children}
    </span>
  );
}
