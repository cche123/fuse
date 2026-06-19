"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_USER, notifications, type AppNotification } from "@/lib/brand";

const typeStyles: Record<AppNotification["type"], string> = {
  critical: "bg-[var(--status-critical)]",
  ai: "bg-[var(--status-ai)]",
  customer: "bg-[var(--trade-mechanical)]",
  margin: "bg-[var(--margin)]",
  alert: "bg-[var(--status-caution)]",
};

function NotificationsDropdown({
  open,
  onClose,
  items,
  onMarkRead,
}: {
  open: boolean;
  onClose: () => void;
  items: AppNotification[];
  onMarkRead: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const unread = items.filter((n) => !n.read).length;

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full z-50 mt-3 w-[min(100vw-2rem,380px)] border border-[var(--border-strong)] bg-surface-elevated shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
        <div>
          <p className="text-sm font-medium">Notifications</p>
          <p className="text-[11px] text-muted">
            {unread > 0 ? `${unread} unread` : "All caught up"}
          </p>
        </div>
      </div>
      <div className="max-h-[420px] overflow-y-auto divide-y divide-[var(--border)]">
        {items.map((n) => (
          <button
            key={n.id}
            onClick={() => onMarkRead(n.id)}
            className={cn(
              "w-full px-5 py-4 text-left transition-colors hover:bg-surface-hover",
              !n.read && "bg-[var(--accent-soft)]"
            )}
          >
            <div className="flex gap-3">
              <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", typeStyles[n.type])} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm leading-snug">{n.title}</p>
                  <span className="shrink-0 text-[10px] text-muted-faint">{n.time}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{n.detail}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function UserDropdown({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full z-50 mt-3 w-[min(100vw-2rem,320px)] border border-[var(--border-strong)] bg-surface-elevated shadow-xl"
    >
      <div className="border-b border-[var(--border)] px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-surface text-sm font-medium">
            {DEMO_USER.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{DEMO_USER.fullName}</p>
            <p className="truncate text-xs text-muted">
              {DEMO_USER.title} · {DEMO_USER.company}
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">{DEMO_USER.summary}</p>
      </div>
      <div className="grid grid-cols-3 gap-px border-b border-[var(--border)] bg-[var(--border)]">
        {DEMO_USER.stats.map((s) => (
          <div key={s.label} className="bg-surface-elevated px-3 py-3 text-center">
            <p className="text-sm font-medium tabular-nums">{s.value}</p>
            <p className="mt-0.5 text-[10px] text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="px-5 py-4">
        <p className="label-editorial mb-2">Current focus</p>
        <ul className="space-y-1.5">
          {DEMO_USER.focus.map((item) => (
            <li key={item} className="text-xs leading-relaxed text-muted">
              · {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[11px] text-muted-faint">{DEMO_USER.email}</p>
      </div>
    </div>
  );
}

export function TopBar({ title, subtitle }: { title: string; subtitle?: string }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [notifItems, setNotifItems] = useState(notifications);

  const unreadCount = notifItems.filter((n) => !n.read).length;

  const markRead = (id: string) => {
    setNotifItems((items) => items.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <header className="border-b border-[var(--border)] px-6 pb-10 pt-8 sm:px-10 sm:pb-12 sm:pt-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 pr-4">
          <h1 className="font-serif text-2xl font-normal tracking-tight sm:text-3xl">{title}</h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{subtitle}</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen((o) => !o);
                setUserOpen(false);
              }}
              className="relative rounded-sm p-2 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {unreadCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--status-critical)] px-1 text-[9px] font-medium text-white">
                  {unreadCount}
                </span>
              )}
            </button>
            <NotificationsDropdown
              open={notifOpen}
              onClose={() => setNotifOpen(false)}
              items={notifItems}
              onMarkRead={markRead}
            />
          </div>
          <div className="relative">
            <button
              onClick={() => {
                setUserOpen((o) => !o);
                setNotifOpen(false);
              }}
              className="flex items-center gap-3 rounded-sm border border-transparent px-2 py-1.5 text-left transition-colors hover:border-[var(--border)] hover:bg-surface-hover"
            >
              <div className="hidden h-8 w-8 shrink-0 items-center justify-center border border-[var(--border)] bg-surface text-xs font-medium sm:flex">
                {DEMO_USER.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium">{DEMO_USER.shortName}</p>
                <p className="truncate text-[11px] text-muted">{DEMO_USER.title}</p>
              </div>
            </button>
            <UserDropdown open={userOpen} onClose={() => setUserOpen(false)} />
          </div>
        </div>
      </div>
    </header>
  );
}
