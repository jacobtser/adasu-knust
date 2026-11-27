"use client";

import Image from "next/image";
import { Bot, Eraser, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AI_KB, DEFAULT_CHIPS, EXECS, FALLBACK } from "@/data/ai-kb";

type Msg = { role: "bot" | "user"; html: string };
type Topic = { answer: string; more?: string; chips?: string[]; isGreeting?: boolean };

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function md(s: string) {
  return s
    .replace(
      /\[([^\]]+)\]\((https?:[^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function timeGreeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "I nyã́ã́ mo";
  if (h >= 12 && h < 17) return "I haa mo";
  if (h >= 17 && h < 21) return "I táá mo ámā";
  return "O kɛ hwɔmĩ̄";
}

function findExec(q: string) {
  const norm = q.toLowerCase();
  let best: (typeof EXECS)[number] | null = null;
  let bestLen = 0;
  for (const ex of EXECS) {
    for (const kw of ex.keys) {
      const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
      if (re.test(norm) && kw.length > bestLen) {
        best = ex;
        bestLen = kw.length;
      }
    }
  }
  return best;
}

function matchIntent(raw: string, lastTopic: Topic | null): Topic | null {
  const q = ` ${raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")} `;
  if (
    /^ more | tell me more | what else | anything else | go on /.test(q) &&
    lastTopic?.more
  ) {
    return { answer: lastTopic.more, chips: lastTopic.chips || DEFAULT_CHIPS };
  }
  let best: Topic | null = null;
  let bestScore = 0;
  for (const item of AI_KB) {
    let score = 0;
    for (const kw of item.match) {
      const re = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
      if (re.test(q)) score += kw.length >= 6 ? 3 : 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best && bestScore >= 1.5 ? best : null;
}

export function AdasuAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [badge, setBadge] = useState(true);
  const lastTopic = useRef<Topic | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const greeted = useRef(false);

  useEffect(() => {
    if (greeted.current) return;
    greeted.current = true;
    setMessages([
      {
        role: "bot",
        html: `${timeGreeting()}! Welcome to the ADA Students’ Union (ADASU) - <strong>KNUST Chapter</strong>. I’m <strong>Adasu AI</strong>, your official union assistant with deep knowledge of our executives, events, constitution, resources and the Ada community. What would you like to know?`,
      },
    ]);
    setChips(DEFAULT_CHIPS);
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  function sendQuestion(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setMessages((m) => [...m, { role: "user", html: escapeHtml(q) }]);
    setInput("");
    setBusy(true);

    const ex = findExec(q);
    let topic: Topic | null = null;
    if (ex) {
      topic = {
        answer: `<strong>${ex.name}</strong> is our <strong>${ex.role}</strong>. ${ex.duty}`,
        chips: ["Who are the executives?", "Upcoming events", "Contact information"],
      };
    } else {
      topic = matchIntent(q, lastTopic.current);
    }
    if (!topic) topic = FALLBACK;
    if (topic.isGreeting) {
      topic = { answer: `${timeGreeting()}! ${topic.answer}`, chips: topic.chips };
    }

    lastTopic.current = topic;
    const plain = topic.answer.replace(/<[^>]+>/g, "");
    const delay = 450 + Math.min(plain.length * 5, 1200);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: "bot", html: md(topic!.answer) }]);
      setChips(topic!.chips || []);
      setBusy(false);
    }, delay);
  }

  function clearChat() {
    lastTopic.current = null;
    setMessages([
      {
        role: "bot",
        html: `${timeGreeting()}! Welcome to the ADA Students’ Union (ADASU) - <strong>KNUST Chapter</strong>. I’m <strong>Adasu AI</strong>, your official union assistant with deep knowledge of our executives, events, constitution, resources and the Ada community. What would you like to know?`,
      },
    ]);
    setChips(DEFAULT_CHIPS);
  }

  return (
    <>
      <button
        aria-label={open ? "Close ADASU AI chat" : "Open ADASU AI chat"}
        onClick={() => {
          setOpen((o) => !o);
          setBadge(false);
        }}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3498db,#2c3e50)] text-white shadow-xl shadow-secondary/30 transition hover:scale-105"
      >
        {open ? <X size={24} /> : <Bot size={26} />}
        {!open && badge && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold">
            1
          </span>
        )}
      </button>

      <div
        role="dialog"
        aria-label="ADASU AI assistant chat"
        className={`fixed bottom-24 right-4 z-[60] flex w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl transition-all duration-300 sm:right-5 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ height: "min(38rem, calc(100dvh - 7.5rem))" }}
      >
        <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#2c3e50,#3498db)] px-4 py-3 text-white">
          <Image
            src="/logo.png"
            alt="ADASU logo"
            width={40}
            height={40}
            className="rounded-full bg-white p-0.5"
          />
          <div className="min-w-0 flex-1">
            <p className="font-serif font-semibold leading-tight">Adasu AI</p>
            <p className="flex items-center gap-1.5 text-xs text-white/85">
              <span className="h-2 w-2 rounded-full bg-green-400" /> Online - ADASU KNUST
              Assistant
            </p>
          </div>
          <button
            aria-label="Clear chat"
            onClick={clearChat}
            className="rounded-full p-2 hover:bg-white/15"
          >
            <Eraser size={16} />
          </button>
          <button
            aria-label="Close chat"
            onClick={() => setOpen(false)}
            className="rounded-full p-2 hover:bg-white/15"
          >
            <X size={16} />
          </button>
        </div>

        <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto bg-bg p-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "bot"
                  ? "bg-surface text-text shadow-sm [&_a]:font-semibold [&_a]:text-secondary [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
                  : "ml-auto bg-[linear-gradient(135deg,#3498db,#2c3e50)] text-white"
              }`}
              dangerouslySetInnerHTML={{ __html: m.html }}
            />
          ))}
          {typing && (
            <div className="max-w-[88%] rounded-2xl bg-surface px-4 py-3 shadow-sm">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-text-muted [animation-delay:300ms]" />
              </div>
            </div>
          )}
        </div>

        {chips.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-border bg-bg px-4 py-3">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => sendQuestion(c)}
                className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary transition hover:bg-secondary hover:text-white"
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="border-t border-border bg-surface p-3">
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendQuestion(input);
                }
              }}
              rows={1}
              placeholder="Ask me anything about ADASU..."
              aria-label="Type your question"
              className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              aria-label="Send message"
              onClick={() => sendQuestion(input)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-white transition hover:bg-accent"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-text-muted">
            Adasu AI knows ADASU, its executives, events &amp; more
          </p>
        </div>
      </div>
    </>
  );
}
