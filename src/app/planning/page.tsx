"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  pmCalendarEvents,
  assetRiskRanking,
  planningRecommendations,
  technicians,
} from "@/data/mock";
import { cn } from "@/lib/utils";

export default function PlanningPage() {
  const [selectedRec, setSelectedRec] = useState<string | null>("pl1");

  return (
    <>
      <TopBar
        title="Planning"
        subtitle="Schedule PM, optimize routes, and allocate technicians across your sites."
      />

      <PageContent className="space-y-14 sm:space-y-16">
        <section>
          <SectionHeader index="001" label="Schedule" title="PM calendar — next 7 days" />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {pmCalendarEvents.map((event) => (
              <div
                key={event.id}
                className={cn(
                  "flex items-center gap-6 px-6 py-4",
                  event.status === "overdue" && "bg-[var(--status-critical-bg)]"
                )}
              >
                <div className="w-16 shrink-0">
                  <p className="text-[11px] text-muted">{event.date.split(" ")[0]}</p>
                  <p className="font-serif text-xl">{event.date.split(" ")[1]}</p>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{event.task}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {event.site} · {event.tech}
                  </p>
                </div>
                <Badge variant={event.status === "overdue" ? "critical" : "default"}>
                  {event.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="002" label="Resources" title="Technician availability" />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-3">
            {technicians.map((tech) => (
              <div key={tech.id} className="bg-background px-6 py-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm">{tech.name}</p>
                    <p className="mt-0.5 text-xs text-muted">{tech.company}</p>
                  </div>
                  <Badge
                    variant={
                      tech.status === "available"
                        ? "positive"
                        : tech.status === "off_duty"
                          ? "default"
                          : "caution"
                    }
                  >
                    {tech.status.replace("_", " ")}
                  </Badge>
                </div>
                <p className="mt-3 text-xs text-muted">{tech.utilization}% utilization</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="003" label="Risk" title="Asset risk ranking" />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {assetRiskRanking.map((asset, i) => (
              <div key={asset.asset} className="flex items-center gap-6 px-6 py-4">
                <span className="w-6 font-mono text-xs text-muted-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{asset.asset}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {asset.site} · {asset.issue}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden h-1 w-24 bg-[var(--border)] sm:block">
                    <div
                      className="h-1"
                      style={{
                        width: `${asset.score}%`,
                        background:
                          asset.score > 80
                            ? "var(--status-critical)"
                            : asset.score > 60
                              ? "var(--status-caution)"
                              : "var(--status-positive)",
                      }}
                    />
                  </div>
                  <span className="w-8 text-right font-serif text-lg tabular-nums">{asset.score}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="004" label="Recommendations" title="AI scheduling intelligence" />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {planningRecommendations.map((rec) => {
              const isSelected = selectedRec === rec.id;
              return (
                <div key={rec.id}>
                  <button
                    onClick={() => setSelectedRec(isSelected ? null : rec.id)}
                    className="w-full px-6 py-4 text-left transition-colors hover:bg-surface-hover"
                  >
                    <p className="text-sm">{rec.title}</p>
                    <p className="mt-1 text-xs text-muted">{rec.reason}</p>
                  </button>
                  {isSelected && (
                    <div className="border-t border-[var(--border)] bg-surface px-6 py-3 text-xs text-[var(--status-positive)]">
                      Impact: {rec.impact}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <section>
            <SectionHeader index="005" label="Optimization" title="Bundled visits" />
            <div className="border border-[var(--trade-mechanical)]/20 bg-[var(--trade-mechanical-bg)] p-6">
              <p className="text-sm">DFW-4 Switchgear IR + DEN-3 Chiller PM</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Route overlap on I-25 corridor · Shared certifications · June 20–21
              </p>
              <p className="mt-4 text-xs font-medium text-[var(--margin)]">
                Save 6.5 labor hours · +$2,400 margin
              </p>
            </div>
          </section>

          <section>
            <SectionHeader index="006" label="Inventory" title="Parts staging" />
            <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
              {[
                { part: "EAT-9395-MB UPS Module", site: "ASH-12", urgency: "critical" as const },
                { part: "DSE-250-FLT Filter Set (×8)", site: "PHX-2", urgency: "caution" as const },
                { part: "ATS Contactor Assembly", site: "LA-1", urgency: "caution" as const },
              ].map((item) => (
                <div key={item.part} className="flex items-center justify-between px-6 py-3.5">
                  <div>
                    <p className="text-sm">{item.part}</p>
                    <p className="text-xs text-muted">{item.site}</p>
                  </div>
                  <Badge variant={item.urgency}>{item.urgency}</Badge>
                </div>
              ))}
            </div>
          </section>
        </div>
      </PageContent>
    </>
  );
}
