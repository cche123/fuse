"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  companyProfile,
  divisionBenchmarkMetrics,
  performanceInsights,
} from "@/data/mock";
import { cn } from "@/lib/utils";

const divisionColors = {
  Electrical: "#e8b84a",
  Mechanical: "#5bafd4",
};

export default function PerformancePage() {
  const [selectedMetric, setSelectedMetric] = useState(0);

  const chartData = divisionBenchmarkMetrics.map((m) => ({
    metric: m.metric.split(" ").slice(0, 2).join(" "),
    Electrical: m.electrical,
    Mechanical: m.mechanical,
    Target: m.target,
  }));

  const current = divisionBenchmarkMetrics[selectedMetric];

  const meetsTarget = (value: number, target: number, higherIsBetter: boolean) =>
    higherIsBetter ? value >= target : value <= target;

  return (
    <>
      <TopBar
        title="Performance"
        subtitle="Margin, utilization, and operational metrics across your electrical and mechanical divisions."
      />

      <PageContent className="space-y-14 sm:space-y-16">
        <section>
          <SectionHeader index="001" label="Organization" title={companyProfile.name} />
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-4">
            <div className="bg-background px-6 py-6 md:col-span-1">
              <p className="label-editorial">Founded</p>
              <p className="mt-2 font-serif text-2xl">{companyProfile.founded}</p>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Data center electrical & mechanical services — UPS, switchgear, cooling, and
                generator maintenance.
              </p>
            </div>
            <div className="bg-background px-6 py-6 md:col-span-3">
              <div className="grid grid-cols-3 gap-6 border-b border-[var(--border)] pb-5">
                <div>
                  <p className="font-serif text-2xl">{companyProfile.sites}</p>
                  <p className="text-[11px] text-muted">Active sites</p>
                </div>
                <div>
                  <p className="font-serif text-2xl">{companyProfile.techs}</p>
                  <p className="text-[11px] text-muted">Technicians</p>
                </div>
                <div>
                  <p className="font-serif text-2xl">${companyProfile.revenue}M</p>
                  <p className="text-[11px] text-muted">Annual revenue</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {companyProfile.regions.map((region) => (
                  <div
                    key={region.name}
                    className="border border-[var(--border)] px-4 py-3"
                  >
                    <p className="text-sm">{region.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {region.sites} sites · {region.techs} techs
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionHeader
            index="002"
            label="Benchmarks"
            title="Electrical vs mechanical performance"
          />
          <div className="border border-[var(--border)] p-4 sm:p-6">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartData} barGap={4} barSize={12}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="metric"
                  tick={{ fontSize: 10, fill: "var(--muted)" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                  height={50}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "var(--muted)" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Electrical" fill={divisionColors.Electrical} radius={0} />
                <Bar dataKey="Mechanical" fill={divisionColors.Mechanical} radius={0} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <SectionHeader index="003" label="Detail" title="Metric breakdown" />
          <div className="mb-6 flex flex-wrap gap-2">
            {divisionBenchmarkMetrics.map((m, i) => (
              <button
                key={m.metric}
                onClick={() => setSelectedMetric(i)}
                className={cn(
                  "border px-3 py-1.5 text-xs transition-colors",
                  selectedMetric === i
                    ? "border-foreground text-foreground"
                    : "border-[var(--border)] text-muted hover:border-[var(--border-strong)]"
                )}
              >
                {m.metric}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
            {[
              { name: "Electrical", value: current.electrical, color: divisionColors.Electrical },
              { name: "Mechanical", value: current.mechanical, color: divisionColors.Mechanical },
              { name: "Target", value: current.target, color: "var(--muted)" },
            ].map((row) => {
              const onTarget =
                row.name !== "Target" &&
                meetsTarget(row.value, current.target, current.higherIsBetter);
              return (
                <div key={row.name} className="bg-background px-6 py-5 text-center">
                  <p className="label-editorial">{row.name}</p>
                  <p className="mt-2 font-serif text-3xl tabular-nums" style={{ color: row.color }}>
                    {row.value}
                    <span className="ml-1 font-sans text-sm text-muted">{current.unit}</span>
                  </p>
                  {onTarget && (
                    <Badge variant="positive" className="mt-3">
                      On target
                    </Badge>
                  )}
                  {row.name !== "Target" && !onTarget && (
                    <Badge variant="caution" className="mt-3">
                      Below target
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeader
            index="004"
            label="Recommendations"
            title="Where Fuse can improve your margins"
          />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {performanceInsights.map((insight) => (
              <div key={insight.id} className="px-5 py-5 sm:px-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-sm leading-snug">{insight.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{insight.detail}</p>
                  </div>
                  <Badge variant="neutral" className="shrink-0 self-start">
                    {insight.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="005" label="Impact" title="Estimated margin improvement" />
          <div className="grid grid-cols-1 gap-px border border-[var(--margin)]/30 bg-[var(--border)] sm:grid-cols-3">
            {[
              { value: "$420K", label: "Change order capture opportunity", color: "var(--margin)" },
              { value: "$340K", label: "Faster closeout & invoicing", color: "var(--status-ai)" },
              { value: "8 pts", label: "PM compliance improvement", color: "var(--trade-mechanical)" },
            ].map((item) => (
              <div key={item.label} className="bg-background px-6 py-8 text-center">
                <p className="font-serif text-3xl" style={{ color: item.color }}>
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </section>
      </PageContent>
    </>
  );
}
