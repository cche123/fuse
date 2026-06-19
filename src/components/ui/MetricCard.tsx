"use client";

import { cn, formatCurrency, formatPercent } from "@/lib/utils";
import { useState } from "react";

const accentMap: Record<string, string> = {
  "Active Tickets": "border-l-[var(--trade-mechanical)]",
  "High-Risk Sites": "border-l-[var(--status-critical)]",
  "Avg Response": "border-l-[var(--status-caution)]",
  "Gross Margin": "border-l-[var(--margin)]",
  "PM Compliance": "border-l-[var(--status-positive)]",
  Documentation: "border-l-[var(--status-ai)]",
};

export function MetricCard({
  label,
  value,
  unit,
  trend,
  trendLabel,
  format = "number",
  onClick,
}: {
  label: string;
  value: number;
  unit?: string;
  trend?: number;
  trendLabel?: string;
  format?: "number" | "currency" | "percent" | "time";
  icon?: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const displayValue =
    format === "currency"
      ? formatCurrency(value)
      : format === "percent"
        ? formatPercent(value)
        : format === "time"
          ? `${value}m`
          : value.toLocaleString();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className={cn(
        "group relative min-h-[132px] border-l-2 bg-surface px-5 py-5 transition-colors",
        accentMap[label] ?? "border-l-[var(--border-strong)]",
        onClick && "cursor-pointer hover:bg-surface-hover"
      )}
    >
      <p className="label-editorial">{label}</p>
      <p className="mt-3 break-words font-serif text-2xl font-normal tabular-nums tracking-tight xl:text-3xl">
        {displayValue}
        {unit && <span className="ml-1 font-sans text-sm text-muted">{unit}</span>}
      </p>
      {trend !== undefined && (
        <p className="mt-2 text-xs text-muted">
          <span
            className={cn(
              "font-medium",
              trend >= 0 ? "text-[var(--status-positive)]" : "text-[var(--status-critical)]"
            )}
          >
            {trend >= 0 ? "+" : ""}
            {trend}%
          </span>
          <span className="ml-1.5">vs prior month</span>
        </p>
      )}
      {trendLabel && (
        <p
          className={cn(
            "absolute inset-x-5 bottom-4 text-xs leading-relaxed text-muted transition-opacity duration-200",
            hovered ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          {trendLabel}
        </p>
      )}
    </div>
  );
}
