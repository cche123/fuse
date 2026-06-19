"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getFuseResponse,
  getWelcomeMessage,
  QUICK_PROMPTS,
} from "@/lib/fuse-assist";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

function renderContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-medium text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part.split("\n").map((line, j, arr) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < arr.length - 1 && <br />}
      </span>
    ));
  });
}

export function FuseAssist() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const seedWelcome = useCallback(() => {
    setMessages((current) => {
      if (current.length > 0) return current;
      return [
        {
          id: "welcome",
          role: "assistant",
          content: getWelcomeMessage(pathname),
        },
      ];
    });
  }, [pathname]);

  const openPanel = useCallback(() => {
    setOpen(true);
    seedWelcome();
  }, [seedWelcome]);

  const togglePanel = useCallback(() => {
    setOpen((wasOpen) => {
      if (!wasOpen) seedWelcome();
      return !wasOpen;
    });
  }, [seedWelcome]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        togglePanel();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [togglePanel]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const sendMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);

    const delay = 600 + Math.min(trimmed.length * 20, 800);
    setTimeout(() => {
      const response = getFuseResponse(trimmed);
      setMessages((m) => [
        ...m,
        { id: `a-${Date.now()}`, role: "assistant", content: response },
      ]);
      setThinking(false);
    }, delay);
  }, [thinking]);

  return (
    <>
      {!open && (
        <button
          onClick={openPanel}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 border border-[var(--status-ai)]/30 bg-surface-elevated px-4 py-3 shadow-lg transition-colors hover:border-[var(--status-ai)]/50 hover:bg-surface-hover"
          aria-label="Open Fuse Assist"
        >
          <Sparkles className="h-4 w-4 text-[var(--status-ai)]" />
          <span className="text-sm font-medium">Ask Fuse</span>
          <kbd className="hidden rounded border border-[var(--border)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
            ⌘K
          </kbd>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex w-[min(calc(100vw-2rem),400px)] flex-col border border-[var(--border-strong)] bg-surface-elevated shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[var(--status-ai)]" />
              <div>
                <p className="text-sm font-medium">Fuse Assist</p>
                <p className="text-[10px] text-muted">Operations intelligence · no API required</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-sm p-1 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex max-h-[340px] flex-col gap-4 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2.5",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-[10px]",
                    msg.role === "assistant"
                      ? "bg-[var(--status-ai-bg)] text-[var(--status-ai)]"
                      : "bg-surface-hover text-muted"
                  )}
                >
                  {msg.role === "assistant" ? (
                    <Sparkles className="h-3 w-3" />
                  ) : (
                    <MessageSquare className="h-3 w-3" />
                  )}
                </div>
                <div
                  className={cn(
                    "min-w-0 max-w-[85%] rounded-sm px-3 py-2.5 text-xs leading-relaxed",
                    msg.role === "assistant"
                      ? "bg-background text-muted"
                      : "bg-[var(--status-ai-bg)] text-foreground"
                  )}
                >
                  {renderContent(msg.content)}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-2.5">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[var(--status-ai-bg)]">
                  <Sparkles className="h-3 w-3 text-[var(--status-ai)]" />
                </div>
                <div className="flex items-center gap-1 px-3 py-2.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--status-ai)]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--status-ai)] [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--status-ai)] [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border)] px-3 py-2.5">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  disabled={thinking}
                  className="rounded-sm border border-[var(--border)] px-2 py-1 text-[10px] text-muted transition-colors hover:border-[var(--status-ai)]/40 hover:text-[var(--status-ai)] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about tickets, margin, SLA..."
                disabled={thinking}
                className="min-w-0 flex-1 border border-[var(--border)] bg-background px-3 py-2 text-xs outline-none transition-colors placeholder:text-muted-faint focus:border-[var(--status-ai)]/50 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || thinking}
                className="flex shrink-0 items-center justify-center border border-[var(--status-ai)] bg-[var(--status-ai-bg)] px-3 py-2 text-[var(--status-ai)] transition-opacity disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
