"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChatBubbleLeftEllipsisIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What services do you offer?",
  "How much for a portfolio site?",
  "Can you install solar?",
  "Tell me about AI chatbot integration",
];

const WELCOME: Msg = {
  role: "assistant",
  content:
    "Hi! I'm AZ Assistant 🤖⚡ — ask me anything about Abdul Aziz's electrical or tech services. How can I help?",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      const data = await res.json();
      if (!res.ok || !data.reply) {
        throw new Error(data.error || "Failed");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Something went wrong. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#C9A84C] to-[#FFD700] text-black shadow-[0_0_30px_rgba(201,168,76,0.5)] sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#FFD700]/30" />
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <XMarkIcon className="relative h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChatBubbleLeftEllipsisIcon className="relative h-7 w-7" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 z-50 flex h-[560px] max-h-[calc(100dvh-7rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#C9A84C]/40 bg-gradient-to-br from-[#0f0f0f] via-[#0a0a0a] to-[#0f0f0f] shadow-[0_0_50px_rgba(201,168,76,0.3)] sm:right-6 sm:w-[400px]"
          >
            {/* Corner accents */}
            <span className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#FFD700]" />
            <span className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-[#FFD700]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#FFD700]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#FFD700]" />

            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-[#C9A84C]/30 bg-black/50 px-4 py-3 backdrop-blur">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#C9A84C]/50 bg-[#C9A84C]/15">
                <SparklesIcon className="h-5 w-5 text-[#FFD700]" />
                <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-black" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-[family-name:var(--font-orbitron)] text-sm font-bold uppercase tracking-wider text-[#FFD700]">
                  AZ Assistant
                </p>
                <p className="truncate font-[family-name:var(--font-rajdhani)] text-xs text-[#A0A0A0]">
                  Online · Replies instantly
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-md border border-[#C9A84C]/30 p-1.5 text-[#C9A84C] transition hover:bg-[#C9A84C]/10 hover:text-[#FFD700]"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m, i) => (
                <Bubble key={i} role={m.role} content={m.content} />
              ))}

              {loading && (
                <div className="flex items-center gap-2">
                  <div className="rounded-2xl rounded-bl-sm border border-[#C9A84C]/30 bg-[#111] px-4 py-3">
                    <div className="flex gap-1">
                      <Dot delay={0} />
                      <Dot delay={0.15} />
                      <Dot delay={0.3} />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  {error}
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="mt-4 space-y-2">
                  <p className="font-[family-name:var(--font-rajdhani)] text-xs uppercase tracking-[0.25em] text-[#C9A84C]/70">
                    Quick prompts
                  </p>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="block w-full rounded-lg border border-[#C9A84C]/30 bg-black/40 px-3 py-2 text-left text-sm text-[#F5F5F5] transition hover:border-[#FFD700]/60 hover:bg-[#C9A84C]/10 hover:text-[#FFD700]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="relative border-t border-[#C9A84C]/30 bg-black/50 p-3 backdrop-blur"
            >
              <div className="flex items-center gap-2 rounded-xl border border-[#C9A84C]/40 bg-[#0a0a0a] px-3 py-2 transition focus-within:border-[#FFD700]/70 focus-within:shadow-[0_0_15px_rgba(201,168,76,0.25)]">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  disabled={loading}
                  className="flex-1 bg-transparent font-[family-name:var(--font-rajdhani)] text-sm text-[#F5F5F5] placeholder:text-[#666] focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#C9A84C] to-[#FFD700] text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <PaperAirplaneIcon className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center font-[family-name:var(--font-rajdhani)] text-[10px] uppercase tracking-[0.25em] text-[#A0A0A0]/70">
                Powered by Groq · llama-3.3-70b
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ role, content }: Msg) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 font-[family-name:var(--font-rajdhani)] text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-gradient-to-br from-[#C9A84C] to-[#FFD700] text-black"
            : "rounded-bl-sm border border-[#C9A84C]/30 bg-[#111] text-[#F5F5F5]"
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 0.9, repeat: Infinity, delay }}
      className="h-2 w-2 rounded-full bg-[#FFD700]"
    />
  );
}
