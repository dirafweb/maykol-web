"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n";
import { useTTS } from "@/components/use-tts";
import { useMic } from "@/components/use-mic";

type Msg = { role: "user" | "assistant"; content: string };

export function AskAi() {
  const { c, locale } = useI18n();
  const a = c.assistant;

  const [open, setOpen] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: a.greeting },
  ]);

  const { speaking, speak, stop } = useTTS(locale);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const voiceModeRef = useRef(voiceMode);
  voiceModeRef.current = voiceMode;

  // Dictado: al terminar de hablar, envía la pregunta.
  const mic = useMic((text) => {
    setInput("");
    send(text);
  }, locale);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || loading) return;
    const history = messages.slice(-6);
    setMessages((m) => [...m, { role: "user", content: message }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history, lang: locale }),
      });
      const data = await res.json();
      const reply: string = data.reply || a.defaultAnswer;
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
      if (voiceModeRef.current) {
        await speak(reply);
        // Manos libres: al terminar de hablar, reactiva el micrófono.
        if (voiceModeRef.current) mic.start();
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: a.defaultAnswer }]);
    } finally {
      setLoading(false);
    }
  }

  function toggleVoiceMode() {
    const next = !voiceMode;
    setVoiceMode(next);
    if (!next) {
      stop();
      mic.stop();
    }
  }

  return (
    <>
      {/* Botón flotante */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={a.fabLabel}
          className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-4 font-semibold text-[var(--accent-ink)] shadow-[0_14px_40px_-12px_rgba(168,85,247,0.8)] transition-transform hover:scale-105"
        >
          <SparkIcon />
          <span className="hidden sm:inline">{a.fabLabel}</span>
        </button>
      )}

      {/* Panel de chat */}
      {open && (
        <div className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elev)] shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
                <SparkIcon />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">{a.title}</p>
                <p className="text-xs text-[var(--text-faint)]">
                  {speaking ? "🔊 …" : mic.listening ? a.listening : a.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={toggleVoiceMode}
                title={voiceMode ? a.voiceOn : a.voiceOff}
                aria-label={voiceMode ? a.voiceOn : a.voiceOff}
                className={`grid h-8 w-8 place-items-center rounded-full border transition ${
                  voiceMode
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--text)]"
                }`}
              >
                <WaveIcon />
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  stop();
                  mic.stop();
                }}
                aria-label="Cerrar"
                className="grid h-8 w-8 place-items-center rounded-full text-[var(--text-dim)] hover:text-[var(--text)]"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Mensajes */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--surface)] text-[var(--text-dim)]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text-faint)]">
                  <span className="inline-flex gap-1">
                    <Dot /> <Dot /> <Dot />
                  </span>
                </div>
              </div>
            )}
            {mic.interim && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl bg-[var(--surface)] px-3.5 py-2.5 text-sm italic text-[var(--text-faint)]">
                  {mic.interim}
                </div>
              </div>
            )}
          </div>

          {/* Entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-3"
          >
            {mic.supported && (
              <button
                type="button"
                onClick={mic.toggle}
                aria-label={a.listening}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${
                  mic.listening
                    ? "animate-pulse border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--text)]"
                }`}
              >
                <MicIcon />
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={a.placeholder}
              className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={a.send}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition hover:scale-105 disabled:opacity-40"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M12 2l1.9 5.8L20 9.7l-5.1 2.9L12 18l-2.9-5.4L4 9.7l6.1-1.9L12 2z" />
    </svg>
  );
}
function WaveIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <rect x="2" y="9" width="2.5" height="6" rx="1.25" />
      <rect x="7" y="5" width="2.5" height="14" rx="1.25" />
      <rect x="12" y="8" width="2.5" height="8" rx="1.25" />
      <rect x="17" y="3" width="2.5" height="18" rx="1.25" />
    </svg>
  );
}
function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3z" />
      <path d="M19 11a1 1 0 10-2 0 5 5 0 01-10 0 1 1 0 10-2 0 7 7 0 006 6.92V21a1 1 0 102 0v-3.08A7 7 0 0019 11z" />
    </svg>
  );
}
function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a1 1 0 00-1.39 1.2L4 11l10 1-10 1-1.99 6.2a1 1 0 001.39 1.2z" />
    </svg>
  );
}
function Dot() {
  return <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-current" />;
}
