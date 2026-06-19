import { cn } from "@/lib/utils";

export type TradeType = "electrical" | "mechanical" | "both";

export function getTradeFromLabel(trade: string): TradeType {
  const t = trade.toLowerCase();
  if (t.includes("electrical") || t.includes("ups") || t.includes("switchgear") || t.includes("generator")) {
    return "electrical";
  }
  if (t.includes("mechanical") || t.includes("hvac") || t.includes("crah") || t.includes("chiller") || t.includes("cooling") || t.includes("plumbing")) {
    return "mechanical";
  }
  return "both";
}

const tradeStyles: Record<TradeType, string> = {
  electrical: "text-[var(--trade-electrical)] border-[var(--trade-electrical)]/25 bg-[var(--trade-electrical-bg)]",
  mechanical: "text-[var(--trade-mechanical)] border-[var(--trade-mechanical)]/25 bg-[var(--trade-mechanical-bg)]",
  both: "text-[var(--status-neutral)] border-[var(--status-neutral)]/20 bg-[var(--status-neutral-bg)]",
};

export function TradeBadge({ trade, className }: { trade: string; className?: string }) {
  const type = getTradeFromLabel(trade);
  const label = type === "electrical" ? "Electrical" : type === "mechanical" ? "Mechanical" : trade.split("—")[0]?.trim() || trade;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-sm border px-2 py-0.5 text-[11px] font-medium",
        tradeStyles[type],
        className
      )}
    >
      {label}
    </span>
  );
}

export function LayerBadge({
  layer,
  className,
}: {
  layer: "operational" | "strategic";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-sm border px-2 py-0.5 text-[11px] font-medium",
        layer === "operational"
          ? "text-[var(--trade-mechanical)] border-[var(--trade-mechanical)]/25 bg-[var(--trade-mechanical-bg)]"
          : "text-[var(--trade-strategic)] border-[var(--trade-strategic)]/25 bg-[var(--trade-strategic-bg)]",
        className
      )}
    >
      {layer === "operational" ? "Operations" : "Business"}
    </span>
  );
}

export function MarginTag({ value, className }: { value: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center text-[11px] font-medium text-[var(--margin)]",
        className
      )}
    >
      {value}
    </span>
  );
}
