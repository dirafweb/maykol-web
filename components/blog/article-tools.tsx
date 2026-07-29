"use client";

import { useI18n } from "@/components/i18n";
import { useTTS } from "@/components/use-tts";

// Barra de herramientas del artículo: escuchar (TTS) + compartir.
export function ArticleTools({ plainText, title }: { plainText: string; title: string }) {
  const { c, locale } = useI18n();
  const { speaking, speak, stop } = useTTS(locale);

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelado */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* sin portapapeles */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={() => (speaking ? stop() : speak(plainText))}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-dim)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
      >
        {speaking ? "⏸ " + c.blog.stopListen : "🔊 " + c.blog.listen}
      </button>
      <button
        onClick={share}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-dim)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
      >
        ↗ {c.blog.share}
      </button>
    </div>
  );
}
