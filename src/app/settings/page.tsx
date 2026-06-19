"use client";

import { TopBar } from "@/components/layout/TopBar";
import { PageContent } from "@/components/layout/PageContent";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTheme } from "@/components/layout/ThemeProvider";
import { DEMO_COMPANY } from "@/lib/brand";
import { companyProfile } from "@/data/mock";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <TopBar title="Settings" subtitle="Configure your workspace and notification preferences." />

      <PageContent narrow className="space-y-12">
        <section>
          <SectionHeader index="001" label="Appearance" title="Theme" />
          <div className="flex items-center justify-between border border-[var(--border)] px-6 py-5">
            <p className="text-sm text-muted">Display mode</p>
            <button
              onClick={toggleTheme}
              className="border border-[var(--border)] px-4 py-2 text-xs font-medium transition-colors hover:bg-surface-hover"
            >
              {theme === "dark" ? "Dark" : "Light"}
            </button>
          </div>
        </section>

        <section>
          <SectionHeader index="002" label="Organization" title="Company profile" />
          <div className="border border-[var(--border)] px-6 py-5">
            <p className="text-sm font-medium">{DEMO_COMPANY.name}</p>
            <p className="mt-1 text-xs text-muted">{DEMO_COMPANY.industry}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-4">
              {[
                { label: "Sites", value: String(companyProfile.sites) },
                { label: "Technicians", value: String(companyProfile.techs) },
                { label: "Contracts", value: String(DEMO_COMPANY.activeContracts) },
                { label: "Regions", value: String(companyProfile.regions.length) },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-xl">{stat.value}</p>
                  <p className="text-[11px] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <SectionHeader index="003" label="Notifications" title="Alerts" />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {[
              { label: "SLA breach alerts", enabled: true },
              { label: "AI recommendation digest", enabled: true },
              { label: "Change order opportunities", enabled: true },
              { label: "PM compliance warnings", enabled: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between px-6 py-4">
                <p className="text-sm">{item.label}</p>
                <span className="text-xs text-muted">{item.enabled ? "On" : "Off"}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="004" label="Governance" title="AI controls" />
          <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
            {[
              { label: "Procedure auto-execution", status: "Disabled", variant: "critical" as const },
              { label: "Customer response auto-send", status: "Review required", variant: "caution" as const },
              { label: "Quote auto-send threshold", status: "< $25,000", variant: "default" as const },
              { label: "Human approval for dispatch", status: "Enabled", variant: "positive" as const },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4 px-6 py-4">
                <p className="min-w-0 text-sm">{item.label}</p>
                <Badge variant={item.variant} className="shrink-0">
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader index="005" label="Workspace" title="Current activity" />
          <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
            {[
              { label: "Active tickets", value: "47" },
              { label: "Open quotes", value: "12" },
              { label: "PM events this week", value: "23" },
              { label: "Technicians on site", value: "34" },
            ].map((stat) => (
              <div key={stat.label} className="bg-background px-5 py-6 text-center">
                <p className="font-serif text-2xl">{stat.value}</p>
                <p className="mt-1 text-[11px] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </PageContent>
    </>
  );
}
