"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DEMO_COMPANY } from "@/lib/brand";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { href: "/", label: "Overview", layer: "ops" as const },
  { href: "/triage", label: "Triage", layer: "ops" as const },
  { href: "/procedures", label: "Procedures", layer: "ops" as const },
  { href: "/field-copilot", label: "Site Copilot", layer: "ops" as const },
  { href: "/planning", label: "Planning", layer: "ops" as const },
  { href: "/estimating", label: "Estimating", layer: "business" as const },
  { href: "/performance", label: "Performance", layer: "business" as const },
  { href: "/settings", label: "Settings", layer: "neutral" as const },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-[var(--border)] bg-background">
      <div className="px-8 py-10">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto px-5">
        <p className="label-editorial mb-2 px-4">Operations</p>
        {navItems
          .filter((i) => i.layer === "ops")
          .map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "mb-0.5 block rounded-sm border-l-2 py-2.5 pl-4 pr-2 text-[13px] transition-colors",
                  active
                    ? "border-[var(--trade-mechanical)] bg-[var(--trade-mechanical-bg)] text-foreground"
                    : "border-transparent text-muted hover:border-[var(--border-strong)] hover:bg-surface-hover hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

        <p className="label-editorial mb-2 mt-6 px-4">Business</p>
        {navItems
          .filter((i) => i.layer === "business")
          .map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "mb-0.5 block rounded-sm border-l-2 py-2.5 pl-4 pr-2 text-[13px] transition-colors",
                  active
                    ? "border-[var(--trade-strategic)] bg-[var(--trade-strategic-bg)] text-foreground"
                    : "border-transparent text-muted hover:border-[var(--border-strong)] hover:bg-surface-hover hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

        <p className="label-editorial mb-2 mt-6 px-4">System</p>
        {navItems
          .filter((i) => i.layer === "neutral")
          .map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "mb-0.5 block rounded-sm border-l-2 py-2.5 pl-4 pr-2 text-[13px] transition-colors",
                  active
                    ? "border-foreground bg-surface-hover text-foreground"
                    : "border-transparent text-muted hover:border-[var(--border-strong)] hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
      </nav>

      <div className="shrink-0 border-t border-[var(--border)] px-8 py-6">
        <button
          onClick={toggleTheme}
          className="label-editorial text-left transition-colors hover:text-foreground"
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <div className="mt-5 rounded-sm border border-[var(--border)] bg-surface p-4">
          <p className="text-xs font-medium">{DEMO_COMPANY.name}</p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            {DEMO_COMPANY.sites} sites · {DEMO_COMPANY.techs} technicians ·{" "}
            {DEMO_COMPANY.blendedMargin}% margin
          </p>
        </div>
      </div>
    </aside>
  );
}
