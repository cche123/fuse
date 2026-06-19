"use client";

import { useEffect, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AIThinking } from "@/components/ui/AIThinking";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  procedureSites,
  procedureAssets,
  procedureTypes,
  jobTypes,
  sampleProcedure,
  type GeneratedProcedure,
} from "@/data/mock";
import { cn } from "@/lib/utils";

export default function ProceduresPage() {
  const [site, setSite] = useState(procedureSites[0].id);
  const [asset, setAsset] = useState(procedureAssets[0].id);
  const [jobType, setJobType] = useState<string>(jobTypes[0]);
  const [procType, setProcType] = useState<string>(procedureTypes[0]);
  const [generating, setGenerating] = useState(false);
  const [procedure, setProcedure] = useState<GeneratedProcedure | null>(null);
  const [visibleSteps, setVisibleSteps] = useState(0);

  const generate = () => {
    setGenerating(true);
    setProcedure(null);
    setVisibleSteps(0);
    setTimeout(() => {
      setGenerating(false);
      setProcedure(sampleProcedure);
    }, 2200);
  };

  useEffect(() => {
    if (procedure) {
      const interval = setInterval(() => {
        setVisibleSteps((s) => {
          if (s >= procedure.steps.length) {
            clearInterval(interval);
            return s;
          }
          return s + 1;
        });
      }, 280);
      return () => clearInterval(interval);
    }
  }, [procedure]);

  const selectClass =
    "mt-2 w-full border border-[var(--border)] bg-background px-3 py-2.5 text-sm focus:border-[var(--border-strong)] focus:outline-none";

  return (
    <>
      <TopBar
        title="Procedures"
        subtitle="MOP, SOP, and EOP drafting for data center electrical and mechanical work — human approval required."
      />

      <PageContent>
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionHeader index="001" label="Builder" title="Configure procedure" />

            <div className="space-y-5 border border-[var(--border)] p-6">
              <div>
                <label className="label-editorial">Site</label>
                <select value={site} onChange={(e) => setSite(e.target.value)} className={selectClass}>
                  {procedureSites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-editorial">Asset</label>
                <select value={asset} onChange={(e) => setAsset(e.target.value)} className={selectClass}>
                  {procedureAssets.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-editorial">Job type</label>
                <select value={jobType} onChange={(e) => setJobType(e.target.value)} className={selectClass}>
                  {jobTypes.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-editorial">Procedure type</label>
                <div className="mt-2 flex gap-2">
                  {procedureTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setProcType(t)}
                      className={cn(
                        "flex-1 border py-2 text-xs font-medium transition-colors",
                        procType === t
                          ? "border-foreground bg-foreground text-background"
                          : "border-[var(--border)] hover:border-[var(--border-strong)]"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={generate}
                disabled={generating}
                className="btn-solid w-full disabled:opacity-40"
              >
                {generating ? "Generating..." : "Generate draft"}
              </button>
            </div>

            <div className="mt-6 border border-[var(--border)] bg-surface p-5">
              <p className="label-editorial text-[var(--status-caution)]">Approval required</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Fuse drafts procedures for review. A senior engineer must approve before any
                on-site execution.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <SectionHeader index="002" label="Output" title="Procedure draft" />

            {generating ? (
              <AIThinking label="Drafting MOP-E-0891 — UPS Module B replacement..." />
            ) : procedure ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between border-b border-[var(--border)] pb-6">
                  <div>
                    <h3 className="font-serif text-xl">MOP-E-0891 — UPS Module B Replacement</h3>
                    <p className="mt-1 text-xs text-muted">Est. {procedure.estimatedDuration}</p>
                  </div>
                  <Badge variant="caution">Pending review</Badge>
                </div>

                <Card>
                  <CardHeader><CardTitle>Objective</CardTitle></CardHeader>
                  <CardContent><p className="text-sm leading-relaxed text-muted">{procedure.objective}</p></CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
                  <Card className="border-0">
                    <CardHeader><CardTitle>Prerequisites</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {procedure.prerequisites.map((p) => (
                          <li key={p} className="text-xs leading-relaxed text-muted">· {p}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-0">
                    <CardHeader><CardTitle>Safety / LOTO</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {procedure.safety.map((s) => (
                          <li key={s} className="text-xs leading-relaxed text-muted">· {s}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Step-by-step actions</CardTitle>
                    <span className="text-xs text-muted">{visibleSteps}/{procedure.steps.length}</span>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-[var(--border)]">
                      {procedure.steps.slice(0, visibleSteps).map((step) => (
                        <div key={step.step} className="px-6 py-4">
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs text-muted-faint">
                              {String(step.step).padStart(2, "0")}
                            </span>
                            <span className="text-xs text-muted">{step.duration}</span>
                          </div>
                          <p className="mt-2 text-sm">{step.action}</p>
                          <p className="mt-1 text-xs text-muted">Expected: {step.expectedResult}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
                  <Card className="border-0">
                    <CardHeader><CardTitle>Rollback</CardTitle></CardHeader>
                    <CardContent>
                      {procedure.rollback.map((r) => (
                        <p key={r} className="mb-2 text-xs leading-relaxed text-muted">· {r}</p>
                      ))}
                    </CardContent>
                  </Card>
                  <Card className="border-0">
                    <CardHeader><CardTitle>Approval routing</CardTitle></CardHeader>
                    <CardContent>
                      {procedure.approvalRouting.map((a, i) => (
                        <p key={a} className="mb-2 text-xs text-muted">
                          {String(i + 1).padStart(2, "0")} — {a}
                        </p>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-[var(--border)] p-5">
                    <p className="label-editorial">Warnings</p>
                    {procedure.warnings.map((w) => (
                      <p key={w} className="mt-2 text-xs text-muted">· {w}</p>
                    ))}
                  </div>
                  <div className="border border-[var(--border)] p-5">
                    <p className="label-editorial text-[var(--status-critical)]">Risk flags</p>
                    {procedure.riskFlags.map((r) => (
                      <p key={r} className="mt-2 text-xs text-muted">· {r}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button className="btn-solid">Submit for review</button>
                  <button className="btn-primary">Export PDF</button>
                </div>
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center border border-dashed border-[var(--border)]">
                <p className="text-sm text-muted">Configure parameters and generate a draft</p>
              </div>
            )}
          </div>
        </div>
      </PageContent>
    </>
  );
}
