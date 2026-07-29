"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n";
import { useMic } from "@/components/use-mic";
import { useTTS } from "@/components/use-tts";

type Msg = { role: "user" | "assistant"; content: string };

// Chat anclado a UN artículo. Pregunta -> /api/blog-ask con el slug.
export function ArticleAi({ slug }: { slug: string }) {
  const { c, locale } = useI18n();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const { speaking, speak, stop } = useTTS(locale);
  const mic = useMic((text) => send(text), locale);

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
      const res = await fetch("/api/blog-ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, message, history, lang: locale }),
      });
      const data = await res.json();
      const reply: string = data.reply || "…";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: locale === "en" ? "Something went wrong." : "Algo salió mal." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="card mt-14 p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
            ✦
          </span>
          <h3 className="font-heading text-lg font-semibold text-[var(--text)]">
            {c.blog.askTitle}
          </h3>
        </div>
        {speaking && (
          <button onClick={stop} className="text-sm text-[var(--text-faint)] hover:text-[var(--text)]">
            ⏸ {c.blog.stopListen}
          </button>
        )}
      </div>

      {messages.length > 0 && (
        <div ref={scrollRef} className="mt-4 max-h-72 space-y-3 overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "bg-[var(--bg)] text-[var(--text-dim)]"
                }`}
              >
                {m.content}
                {m.role === "assistant" && (
                  <button
                    onClick={() => speak(m.content)}
                    className="ml-2 align-middle text-xs text-[var(--text-faint)] hover:text-[var(--accent)]"
                    aria-label={c.blog.listen}
                  >
                    🔊
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && <p className="text-sm text-[var(--text-faint)]">…</p>}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-4 flex items-center gap-2"
      >
        {mic.supported && (
          <button
            type="button"
            onClick={mic.toggle}
            aria-label={c.blog.askTitle}
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${
              mic.listening
                ? "animate-pulse border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--text)]"
            }`}
          >
            🎙
          </button>
        )}
        <input
          value={mic.listening && mic.interim ? mic.interim : input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={c.blog.askPlaceholder}
          className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:scale-105 disabled:opacity-40"
        >
          →
        </button>
      </form>
    </aside>
  );
}
