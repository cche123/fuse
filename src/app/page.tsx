"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { MetricCard } from "@/components/ui/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Drawer } from "@/components/ui/Drawer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TradeBadge, MarginTag } from "@/components/ui/TradeBadge";
import {
  tickets,
  sites,
  aiRecommendations,
  recentActivity,
  summaryMetrics,
  marginByJobType,
  ticketTypeSplit,
  utilizationData,
  slaRiskAlerts,
  changeOrderOpportunities,
  type Ticket as TicketType,
} from "@/data/mock";
import { cn, formatCurrency } from "@/lib/utils";

const severityVariant: Record<string, "critical" | "caution" | "neutral" | "default"> = {
  critical: "critical",
  high: "caution",
  medium: "neutral",
  low: "default",
};

const statusLabels: Record<string, string> = {
  open: "Open",
  dispatched: "Dispatched",
  in_progress: "In Progress",
  pending_parts: "Pending Parts",
  resolved: "Resolved",
};

const marginBarColors: Record<string, string> = {
  "Emergency Response": "var(--status-critical)",
  "Preventive Maintenance": "var(--status-positive)",
  Commissioning: "var(--trade-mechanical)",
  Inspections: "var(--trade-strategic)",
  Retrofits: "var(--status-caution)",
};

export default function OverviewPage() {
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [expandedRec, setExpandedRec] = useState<string | null>(null);

  return (
    <>
      <TopBar
        title="Command Center"
        subtitle="Your command center for electrical and mechanical operations across 34 data center sites."
      />

      {/* Margin impact banner */}
      <div className="mx-6 flex flex-wrap items-center gap-x-8 gap-y-3 border border-[var(--margin)]/20 bg-[var(--margin-bg)] px-6 py-4 sm:mx-10">
        <div className="min-w-0">
          <p className="label-editorial text-[var(--margin)]">Margin impact this month</p>
          <p className="mt-1 font-serif text-xl text-[var(--margin)]">+$342K gross margin · 36.8% blended</p>
        </div>
        <div className="hidden h-8 w-px shrink-0 bg-[var(--border)] md:block" />
        <p className="min-w-0 text-xs leading-relaxed text-muted">
          Fuse identified <span className="text-[var(--margin)]">$420K</span> in change order pipeline and{" "}
          <span className="text-[var(--status-ai)]">14 hrs</span> saved on dispatch routing this week.
        </p>
      </div>

      <PageContent className="pt-10 sm:pt-12">
        <section>
          <p className="label-editorial mb-4">001 — Platform Metrics</p>
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            <MetricCard
              label="Active Tickets"
              value={summaryMetrics.activeTickets.value}
              trend={summaryMetrics.activeTickets.trend}
              trendLabel={summaryMetrics.activeTickets.trendLabel}
            />
            <MetricCard
              label="High-Risk Sites"
              value={summaryMetrics.highRiskSites.value}
              trend={summaryMetrics.highRiskSites.trend}
              trendLabel={summaryMetrics.highRiskSites.trendLabel}
            />
            <MetricCard
              label="Avg Response"
              value={summaryMetrics.avgResponseTime.value}
              format="time"
              trend={summaryMetrics.avgResponseTime.trend}
              trendLabel={summaryMetrics.avgResponseTime.trendLabel}
            />
            <MetricCard
              label="Gross Margin"
              value={summaryMetrics.grossMargin.value}
              format="currency"
              trend={summaryMetrics.grossMargin.trend}
              trendLabel={summaryMetrics.grossMargin.trendLabel}
            />
            <MetricCard
              label="PM Compliance"
              value={summaryMetrics.pmCompliance.value}
              format="percent"
              trend={summaryMetrics.pmCompliance.trend}
              trendLabel={summaryMetrics.pmCompliance.trendLabel}
            />
            <MetricCard
              label="Documentation"
              value={summaryMetrics.docCompleteness.value}
              format="percent"
              trend={summaryMetrics.docCompleteness.trend}
              trendLabel={summaryMetrics.docCompleteness.trendLabel}
            />
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <SectionHeader
            index="002"
            label="Active Operations"
            title="Service tickets and SLA exposure"
            description="Electrical and mechanical issues across UPS, cooling, switchgear, and generator systems."
          />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-12">
            <div className="bg-background lg:col-span-8">
              <div className="border-b border-[var(--border)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium">Open tickets</p>
                <p className="mt-0.5 text-xs text-muted">{tickets.length} requiring action</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {tickets.map((ticket) => (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className="flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-hover sm:flex-row sm:items-center sm:gap-4 sm:px-6"
                  >
                    <div className="flex w-full min-w-0 items-start justify-between gap-3 sm:w-24 sm:shrink-0 sm:flex-col sm:justify-start">
                      <p className="font-mono text-[11px] text-muted">{ticket.id}</p>
                      <p className="text-[11px] text-muted-faint sm:mt-1">{ticket.createdAt}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm leading-snug sm:truncate sm:line-clamp-1">
                        {ticket.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted sm:truncate sm:line-clamp-1">
                        {ticket.site}
                        {ticket.technician && ` · ${ticket.technician}`}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <TradeBadge trade={ticket.trade} />
                        <Badge variant={severityVariant[ticket.severity]}>{ticket.severity}</Badge>
                        {ticket.type === "emergency" && (
                          <Badge variant="critical">emergency</Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center justify-between sm:block sm:text-right">
                      <p
                        className={cn(
                          "text-sm font-medium tabular-nums",
                          ticket.slaMinutesRemaining < 30
                            ? "text-[var(--status-critical)]"
                            : "text-muted"
                        )}
                      >
                        {ticket.slaMinutesRemaining}m SLA
                      </p>
                      <p className="text-[11px] text-muted-faint">{statusLabels[ticket.status]}</p>
                      {ticket.margin && (
                        <MarginTag value={`${ticket.margin}% margin`} className="mt-1 block sm:mt-1" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-background lg:col-span-4">
              <div className="border-b border-[var(--border)] bg-[var(--status-critical-bg)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium text-[var(--status-critical)]">SLA at risk</p>
                <p className="mt-0.5 text-xs text-muted">{slaRiskAlerts.length} tickets breaching soon</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {slaRiskAlerts.map((alert) => (
                  <div key={alert.id} className="px-5 py-4 sm:px-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-muted">{alert.ticket}</span>
                      <Badge variant={alert.severity === "critical" ? "critical" : "caution"}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm leading-snug">{alert.message}</p>
                    <p className="mt-1 text-xs text-muted">{alert.site}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <SectionHeader
            index="003"
            label="Performance"
            title="Utilization and margin by work type"
          />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            <Card className="border-0">
              <CardHeader>
                <CardTitle>Ticket mix</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={ticketTypeSplit}
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {ticketTypeSplit.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {ticketTypeSplit.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-xs">
                      <span className="flex min-w-0 items-center gap-2 text-muted">
                        <span
                          className="inline-block h-2 w-2 shrink-0 rounded-full"
                          style={{ background: item.color }}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="shrink-0 tabular-nums">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0">
              <CardHeader>
                <CardTitle>Technician utilization</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={utilizationData} barSize={18}>
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      domain={[0, 100]}
                      axisLine={false}
                      tickLine={false}
                      width={28}
                    />
                    <Tooltip />
                    <Bar dataKey="utilization" fill="#5b9cf5" radius={0} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0">
              <CardHeader>
                <CardTitle>Gross margin by job type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marginByJobType.map((item) => (
                    <div key={item.type}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="min-w-0 truncate text-xs text-muted">{item.type}</span>
                        <span className="shrink-0 font-serif text-lg tabular-nums">{item.margin}%</span>
                      </div>
                      <div className="mt-2 h-1 w-full bg-[var(--border)]">
                        <div
                          className="h-1 transition-all duration-700"
                          style={{
                            width: `${item.margin}%`,
                            background: marginBarColors[item.type] ?? "var(--accent)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <SectionHeader
            index="004"
            label="Intelligence"
            title="Site exposure and AI recommendations"
          />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-12">
            <div className="bg-background lg:col-span-5">
              <div className="border-b border-[var(--border)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium">Active sites</p>
              </div>
              <div className="max-h-80 divide-y divide-[var(--border)] overflow-y-auto">
                {sites.map((site) => (
                  <div
                    key={site.id}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm">{site.name}</p>
                      <p className="truncate text-xs text-muted">
                        {site.city}, {site.state} · {site.tier}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm tabular-nums">{site.activeTickets}</p>
                      <p
                        className={cn(
                          "text-[11px]",
                          site.riskLevel === "high"
                            ? "text-[var(--status-critical)]"
                            : site.riskLevel === "medium"
                              ? "text-[var(--status-caution)]"
                              : "text-muted-faint"
                        )}
                      >
                        {site.riskLevel} risk
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background lg:col-span-7">
              <div className="border-b border-[var(--status-ai-bg)] bg-[var(--status-ai-bg)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium text-[var(--status-ai)]">Fuse recommendations</p>
                <p className="mt-0.5 text-xs text-muted">Dispatch, PM, and margin actions from live data</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {aiRecommendations.map((rec) => (
                  <div key={rec.id}>
                    <button
                      onClick={() => setExpandedRec(expandedRec === rec.id ? null : rec.id)}
                      className="w-full px-5 py-4 text-left transition-colors hover:bg-surface-hover sm:px-6"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                          <p className="text-sm leading-snug">{rec.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">{rec.summary}</p>
                        </div>
                        <Badge
                          variant={rec.priority === "high" ? "critical" : "caution"}
                          className="self-start shrink-0"
                        >
                          {rec.priority}
                        </Badge>
                      </div>
                      <p className="mt-2 text-xs font-medium text-[var(--margin)]">{rec.impact}</p>
                    </button>
                    {expandedRec === rec.id && (
                      <div className="border-t border-[var(--border)] bg-surface px-5 py-4 text-sm leading-relaxed text-muted sm:px-6">
                        {rec.expanded}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <SectionHeader index="005" label="Pipeline" title="Change orders and recent activity" />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-12">
            <div className="bg-background md:col-span-4">
              <div className="border-b border-[var(--border)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium">Change order opportunities</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {changeOrderOpportunities.map((co) => (
                  <div key={co.id} className="px-5 py-4 sm:px-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] text-muted">{co.ticket}</span>
                      <span className="font-serif text-lg tabular-nums text-[var(--margin)]">
                        {formatCurrency(co.estimate)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-snug">{co.description}</p>
                    <p className="mt-1 text-xs text-muted">
                      {co.site} · {co.probability}% probability
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background md:col-span-8">
              <div className="border-b border-[var(--border)] px-5 py-4 sm:px-6">
                <p className="text-[13px] font-medium">Activity log</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {recentActivity.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6 sm:px-6"
                  >
                    <span className="shrink-0 text-[11px] text-muted-faint sm:w-16">{item.time}</span>
                    <div className="min-w-0">
                      <p className="text-sm">{item.action}</p>
                      <p className="mt-0.5 text-xs text-[var(--status-ai)]">{item.actor}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </PageContent>

      <Drawer
        open={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        title={selectedTicket?.id ?? ""}
      >
        {selectedTicket && (
          <div className="space-y-8">
            <div>
              <div className="flex flex-wrap gap-2">
                <TradeBadge trade={selectedTicket.trade} />
                <Badge variant={severityVariant[selectedTicket.severity]}>
                  {selectedTicket.severity}
                </Badge>
                {selectedTicket.type === "emergency" && (
                  <Badge variant="critical">emergency</Badge>
                )}
                <Badge variant="neutral">{statusLabels[selectedTicket.status]}</Badge>
              </div>
              <h3 className="mt-4 font-serif text-xl leading-snug">{selectedTicket.title}</h3>
            </div>

            <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
              {[
                ["Site", selectedTicket.site],
                ["Asset", selectedTicket.asset],
                ["Trade", selectedTicket.trade],
                ["Technician", selectedTicket.technician ?? "Unassigned"],
                ["SLA remaining", `${selectedTicket.slaMinutesRemaining} min`],
                ["Gross margin", `${selectedTicket.margin}%`],
              ].map(([label, value]) => (
                <div key={label as string}>
                  <dt className="label-editorial">{label}</dt>
                  <dd className="mt-1 break-words">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="label-editorial">Description</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{selectedTicket.description}</p>
            </div>

            <div className="border border-[var(--status-ai)]/20 bg-[var(--status-ai-bg)] p-5">
              <p className="label-editorial text-[var(--status-ai)]">Fuse analysis</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Based on asset history and similar incidents, recommend dispatching certified
                specialist with pre-staged parts. Estimated resolution: 2.5 hours. Projected margin
                impact: +{selectedTicket.margin}% vs. emergency subcontractor path.
              </p>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
