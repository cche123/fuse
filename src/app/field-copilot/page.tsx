"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AIThinking } from "@/components/ui/AIThinking";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fieldNoteExample, fieldCopilotOutput } from "@/data/mock";
import { cn } from "@/lib/utils";

const checklist = [
  { id: "c1", label: "Site access confirmed", done: true },
  { id: "c2", label: "Safety briefing completed", done: true },
  { id: "c3", label: "LOTO applied per EOP", done: true },
  { id: "c4", label: "Asset diagnostics run", done: true },
  { id: "c5", label: "Repair / replacement performed", done: true },
  { id: "c6", label: "Post-work verification", done: true },
  { id: "c7", label: "Customer walkthrough", done: false },
  { id: "c8", label: "Closeout documentation", done: false },
];

const priorIncidents = [
  { date: "Mar 2026", issue: "CRAH-3 VFD hunting", resolution: "Replaced VFD capacitor bank" },
  { date: "Dec 2025", issue: "Filter fouling — all units", resolution: "Semi-annual filter replacement" },
  { date: "Aug 2025", issue: "Hot aisle temp excursion Pod C", resolution: "CRAH-1 refrigerant recharge" },
];

export default function FieldCopilotPage() {
  const [note, setNote] = useState(fieldNoteExample);
  const [processing, setProcessing] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [checkedItems, setCheckedItems] = useState(checklist);

  const processNote = () => {
    setProcessing(true);
    setShowOutput(false);
    setTimeout(() => {
      setProcessing(false);
      setShowOutput(true);
    }, 1800);
  };

  const toggleCheck = (id: string) => {
    setCheckedItems((items) =>
      items.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <>
      <TopBar
        title="Site Copilot"
        subtitle="Technician closeout for CRAH, UPS, switchgear, and generator work — documentation to invoice."
      />

      <PageContent>
        <div className="grid grid-cols-12 gap-10">
          {/* Field interface */}
          <div className="col-span-12 xl:col-span-5">
            <SectionHeader index="001" label="On-site" title="Active job — TKT-4819" />

            <div className="border border-[var(--border)]">
              <div className="border-b border-[var(--border)] px-6 py-4">
                <p className="text-sm">CRAH-3 supply air deviation</p>
                <p className="mt-0.5 text-xs text-muted">
                  Digital Realty PHX-2 · Sarah Okonkwo
                </p>
              </div>

              <div className="space-y-6 p-6">
                <div>
                  <label className="label-editorial">Technician notes</label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={6}
                    className="mt-2 w-full border border-[var(--border)] bg-background px-3 py-2.5 text-sm leading-relaxed focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="label-editorial mb-3">Checklist</p>
                  <div className="divide-y divide-[var(--border)] border border-[var(--border)]">
                    {checkedItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface-hover"
                      >
                        <span
                          className={cn(
                            "flex h-4 w-4 items-center justify-center border text-[10px]",
                            item.done
                              ? "border-[var(--status-positive)] bg-[var(--status-positive-bg)] text-[var(--status-positive)]"
                              : "border-[var(--border)]"
                          )}
                        >
                          {item.done && "✓"}
                        </span>
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
                  <div className="bg-background px-4 py-3">
                    <p className="label-editorial">Parts</p>
                    <p className="mt-1 text-sm">4× DSE-250-FLT</p>
                  </div>
                  <div className="bg-background px-4 py-3">
                    <p className="label-editorial">Labor</p>
                    <p className="mt-1 text-sm">2.5 hours</p>
                  </div>
                </div>

                <button
                  onClick={processNote}
                  disabled={processing}
                  className="btn-solid w-full disabled:opacity-40"
                >
                  {processing ? "Processing..." : "Generate closeout package"}
                </button>
              </div>
            </div>
          </div>

          {/* Context */}
          <div className="col-span-12 xl:col-span-3 space-y-6">
            <SectionHeader index="002" label="Context" title="Asset history" />

            <div className="border border-[var(--border)]">
              <div className="border-b border-[var(--border)] px-5 py-4">
                <p className="text-sm">Liebert DSE 250 CRAH-3</p>
                <p className="text-xs text-muted">Installed 2019 · Last PM Mar 2026</p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {priorIncidents.map((inc) => (
                  <div key={inc.date} className="px-5 py-4">
                    <p className="text-[11px] text-muted-faint">{inc.date}</p>
                    <p className="mt-1 text-sm">{inc.issue}</p>
                    <p className="mt-0.5 text-xs text-muted">{inc.resolution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[var(--border)] bg-surface p-5">
              <p className="label-editorial text-[var(--status-ai)]">Diagnostic hints</p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
                <li>· Check filter differential pressure first</li>
                <li>· VFD hunting often caused by airflow restriction</li>
                <li>· Desert sites: recommend quarterly filter interval</li>
              </ul>
            </div>
          </div>

          {/* Output */}
          <div className="col-span-12 xl:col-span-4">
            <SectionHeader index="003" label="Output" title="Closeout package" />

            {processing ? (
              <AIThinking label="Structuring field notes..." />
            ) : showOutput ? (
              <div className="space-y-4">
                {[
                  { title: "Customer summary", content: fieldCopilotOutput.customerSummary },
                  { title: "Technical summary", content: fieldCopilotOutput.technicalSummary },
                  { title: "Follow-up", content: fieldCopilotOutput.followUp },
                  { title: "Invoice notes", content: fieldCopilotOutput.invoiceNotes },
                ].map((section) => (
                  <Card key={section.title}>
                    <CardHeader>
                      <CardTitle>{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted">{section.content}</p>
                    </CardContent>
                  </Card>
                ))}

                <div className="flex items-center justify-between border border-[var(--border)] px-5 py-4">
                  <div>
                    <p className="text-sm">Customer signature</p>
                    <p className="text-xs text-muted">Pending walkthrough</p>
                  </div>
                  <Badge variant="caution">Awaiting</Badge>
                </div>
              </div>
            ) : (
              <div className="flex h-48 items-center justify-center border border-dashed border-[var(--border)]">
                <p className="text-sm text-muted">Enter notes to generate closeout</p>
              </div>
            )}
          </div>
        </div>
      </PageContent>
    </>
  );
}
