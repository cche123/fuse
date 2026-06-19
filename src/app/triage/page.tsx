"use client";

import { useEffect, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AIThinking, AIProgressSteps } from "@/components/ui/AIThinking";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TradeBadge } from "@/components/ui/TradeBadge";
import { triageIssues, triageResults } from "@/data/mock";
import { cn } from "@/lib/utils";

const sourceLabels: Record<string, string> = {
  email: "Customer email",
  work_order: "Work order portal",
  bms_alert: "BMS / DCIM alert",
  phone: "After-hours call",
};

const workflowSteps = [
  "Input received",
  "AI extraction",
  "Priority scoring",
  "Dispatch recommendation",
  "Customer response draft",
];

export default function TriagePage() {
  const [selectedId, setSelectedId] = useState(triageIssues[0].id);
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(5);
  const [showResults, setShowResults] = useState(true);

  const selected = triageIssues.find((i) => i.id === selectedId)!;
  const results = triageResults[selectedId];

  const runTriage = () => {
    setProcessing(true);
    setShowResults(false);
    setCurrentStep(0);

    const interval = setInterval(() => {
      setCurrentStep((s) => {
        if (s >= 4) {
          clearInterval(interval);
          setTimeout(() => {
            setProcessing(false);
            setShowResults(true);
          }, 400);
          return 5;
        }
        return s + 1;
      });
    }, 550);
  };

  useEffect(() => {
    const timer = window.setTimeout(runTriage, 0);
    return () => window.clearTimeout(timer);
  }, [selectedId]);

  return (
    <>
      <TopBar
        title="Triage"
        subtitle="Classify and dispatch UPS, cooling, switchgear, and generator events as they come in."
      />

      <PageContent>
        <section>
          <SectionHeader
            index="001"
            label="Inbound Queue"
            title="Select an issue to triage"
          />

          <div className="grid grid-cols-12 gap-px border border-[var(--border)] bg-[var(--border)]">
            <div className="col-span-12 bg-background lg:col-span-4">
              <div className="divide-y divide-[var(--border)]">
                {triageIssues.map((issue) => {
                  const isActive = issue.id === selectedId;
                  return (
                    <button
                      key={issue.id}
                      onClick={() => setSelectedId(issue.id)}
                      className={cn(
                        "w-full px-6 py-4 text-left transition-colors",
                        isActive ? "bg-surface" : "hover:bg-surface-hover"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="label-editorial">{sourceLabels[issue.source]}</span>
                        <span className="text-[11px] text-muted-faint">{issue.timestamp}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-snug">
                        {issue.rawInput.split("\n")[0]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="col-span-12 space-y-px bg-[var(--border)] lg:col-span-8">
              {/* Workflow */}
              <div className="bg-background px-6 py-5">
                <p className="label-editorial mb-4">Workflow</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {workflowSteps.map((step, i) => (
                    <span
                      key={step}
                      className={cn(
                        "text-xs",
                        i < currentStep || (!processing && i <= 4)
                          ? "text-foreground"
                          : i === currentStep && processing
                            ? "text-[var(--status-ai)]"
                            : "text-muted-faint"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")} {step}
                    </span>
                  ))}
                </div>
              </div>

              {/* Raw input */}
              <div className="bg-background">
                <div className="border-b border-[var(--border)] px-6 py-4">
                  <p className="text-[13px] font-medium">Raw input</p>
                </div>
                <pre className="overflow-x-auto px-6 py-5 font-mono text-xs leading-relaxed text-muted">
                  {selected.rawInput}
                </pre>
              </div>

              {/* Results */}
              <div className="bg-background px-6 py-5">
                {processing ? (
                  <div>
                    <AIThinking label="Classifying issue and drafting response..." />
                    <div className="mt-4">
                      <AIProgressSteps steps={workflowSteps.slice(1)} currentStep={currentStep} />
                    </div>
                  </div>
                ) : showResults && results ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <p className="text-[13px] font-medium">Analysis complete</p>
                      <Badge variant="ai">{results.confidence}% confidence</Badge>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        ["Classification", results.classification],
                        ["Severity", results.severity],
                        ["Trade", results.trade],
                        ["Site", results.site],
                        ["SLA impact", results.slaImpact],
                        ["Root cause", results.rootCause],
                      ].map(([label, value]) => (
                        <div key={label as string} className="border border-[var(--border)] p-4">
                          <dt className="label-editorial">{label}</dt>
                          <dd className="mt-2 text-sm leading-snug break-words">
                            {label === "Severity" ? (
                              <Badge
                                variant={
                                  results.severity === "critical"
                                    ? "critical"
                                    : results.severity === "high"
                                      ? "caution"
                                      : "neutral"
                                }
                              >
                                {value}
                              </Badge>
                            ) : label === "Trade" ? (
                              <TradeBadge trade={value as string} />
                            ) : (
                              value
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <Card>
                      <CardHeader>
                        <CardTitle>Dispatch recommendation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{results.technicianRec}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {results.toolsParts?.map((item) => (
                            <Badge key={item} variant="default">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Draft customer response</CardTitle>
                        <Badge variant="positive">Ready</Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted">{results.customerResponse}</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button className="btn-solid">Approve & send</button>
                          <button className="btn-primary">Edit draft</button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </PageContent>
    </>
  );
}
