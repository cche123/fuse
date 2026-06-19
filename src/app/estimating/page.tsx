"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AIThinking } from "@/components/ui/AIThinking";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { estimateInput, estimateOutput } from "@/data/mock";
import { cn, formatCurrency } from "@/lib/utils";

export default function EstimatingPage() {
  const [generating, setGenerating] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const generate = () => {
    setGenerating(true);
    setShowOutput(false);
    setTimeout(() => {
      setGenerating(false);
      setShowOutput(true);
    }, 2200);
  };

  return (
    <>
      <TopBar
        title="Estimating"
        subtitle="Quotes and scope for switchgear retrofits, commissioning, and mechanical upgrades — margin protected."
      />

      <PageContent>
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <SectionHeader index="001" label="Inputs" title="Quote configuration" />

            <div className="space-y-5 border border-[var(--border)] p-6">
              <div>
                <label className="label-editorial">Site notes</label>
                <textarea
                  defaultValue={estimateInput.siteNotes}
                  rows={4}
                  className="mt-2 w-full border border-[var(--border)] bg-background px-3 py-2.5 text-sm leading-relaxed focus:outline-none"
                />
              </div>
              <div>
                <label className="label-editorial">Scope request</label>
                <textarea
                  defaultValue={estimateInput.scopeRequest}
                  rows={3}
                  className="mt-2 w-full border border-[var(--border)] bg-background px-3 py-2.5 text-sm leading-relaxed focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Single-line diagrams", count: "3 files" },
                  { label: "Site photos", count: "8 files" },
                ].map((file) => (
                  <div
                    key={file.label}
                    className="border border-dashed border-[var(--border)] px-4 py-6 text-center"
                  >
                    <p className="text-xs text-muted">{file.label}</p>
                    <p className="mt-1 text-[11px] text-muted-faint">{file.count}</p>
                  </div>
                ))}
              </div>
              <div className="border border-[var(--border)] bg-surface p-4">
                <p className="label-editorial">Historical reference</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{estimateInput.historicalRef}</p>
              </div>
              <button
                onClick={generate}
                disabled={generating}
                className="btn-solid w-full disabled:opacity-40"
              >
                {generating ? "Generating..." : "Generate quote draft"}
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <SectionHeader index="002" label="Output" title="Quote analysis" />

            {generating ? (
              <AIThinking label="Building scope, BOM, and margin analysis..." />
            ) : showOutput ? (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-px border border-[var(--border)] bg-[var(--border)]">
                  {[
                    {
                      label: "Suggested price",
                      value: formatCurrency(estimateOutput.priceRange.mid),
                      sub: `${formatCurrency(estimateOutput.priceRange.low)} – ${formatCurrency(estimateOutput.priceRange.high)}`,
                      color: "var(--margin)",
                    },
                    {
                      label: "Projected margin",
                      value: `${estimateOutput.projectedMargin}%`,
                      sub: "Target 38.5%",
                      color: "var(--status-positive)",
                    },
                    {
                      label: "Labor hours",
                      value: String(estimateOutput.laborHours.total),
                      sub: "172 hrs estimated",
                      color: "var(--trade-mechanical)",
                    },
                  ].map((m) => (
                    <div key={m.label} className="bg-background px-5 py-5">
                      <p className="label-editorial">{m.label}</p>
                      <p
                        className="mt-2 break-words font-serif text-2xl tabular-nums"
                        style={{ color: m.color }}
                      >
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs text-muted">{m.sub}</p>
                    </div>
                  ))}
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Scope of work</CardTitle>
                    <Badge variant="ai">Draft</Badge>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-2">
                      {estimateOutput.scopeOfWork.map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-muted">
                          <span className="font-mono text-xs text-muted-faint">{i + 1}</span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle>Bill of materials</CardTitle></CardHeader>
                  <CardContent className="p-0">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-left">
                          <th className="px-6 py-3 label-editorial">Item</th>
                          <th className="px-6 py-3 label-editorial">Qty</th>
                          <th className="px-6 py-3 label-editorial">Unit</th>
                          <th className="px-6 py-3 text-right label-editorial">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {estimateOutput.bom.map((item) => (
                          <tr key={item.item}>
                            <td className="px-6 py-3">{item.item}</td>
                            <td className="px-6 py-3 tabular-nums text-muted">{item.qty}</td>
                            <td className="px-6 py-3 tabular-nums text-muted">
                              {formatCurrency(item.unitCost)}
                            </td>
                            <td className="px-6 py-3 text-right tabular-nums">
                              {formatCurrency(item.total)}
                            </td>
                          </tr>
                        ))}
                        <tr>
                          <td colSpan={3} className="px-6 py-3 text-xs font-medium">
                            Materials subtotal
                          </td>
                          <td className="px-6 py-3 text-right font-serif text-lg">
                            {formatCurrency(estimateOutput.bom.reduce((s, i) => s + i.total, 0))}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
                  <Card className="border-0">
                    <CardHeader><CardTitle>Risk flags</CardTitle></CardHeader>
                    <CardContent>
                      {estimateOutput.riskFlags.map((r) => (
                        <p key={r} className="mb-2 text-xs leading-relaxed text-muted">· {r}</p>
                      ))}
                    </CardContent>
                  </Card>
                  <Card className="border-0">
                    <CardHeader><CardTitle>Change order triggers</CardTitle></CardHeader>
                    <CardContent>
                      {estimateOutput.changeOrderTriggers.map((t) => (
                        <p key={t} className="mb-2 text-xs leading-relaxed text-muted">· {t}</p>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader><CardTitle>Historical comparison</CardTitle></CardHeader>
                  <CardContent className="p-0">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)]">
                          <th className="px-6 py-3 text-left label-editorial">Ref</th>
                          <th className="px-6 py-3 text-left label-editorial">Site</th>
                          <th className="px-6 py-3 text-left label-editorial">Quoted</th>
                          <th className="px-6 py-3 text-left label-editorial">Actual</th>
                          <th className="px-6 py-3 text-right label-editorial">Variance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {estimateOutput.similarJobs.map((job) => (
                          <tr key={job.ref}>
                            <td className="px-6 py-3 font-mono text-xs text-muted">{job.ref}</td>
                            <td className="px-6 py-3">{job.site}</td>
                            <td className="px-6 py-3 tabular-nums">{formatCurrency(job.quoted)}</td>
                            <td className="px-6 py-3 tabular-nums">{formatCurrency(job.actual)}</td>
                            <td
                              className={cn(
                                "px-6 py-3 text-right tabular-nums",
                                job.variance > 0
                                  ? "text-[var(--status-critical)]"
                                  : "text-[var(--status-positive)]"
                              )}
                            >
                              {job.variance > 0 ? "+" : ""}
                              {job.variance}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-3">
                  <button className="btn-solid">Send quote</button>
                  <button className="btn-primary">Request PE review</button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </PageContent>
    </>
  );
}
